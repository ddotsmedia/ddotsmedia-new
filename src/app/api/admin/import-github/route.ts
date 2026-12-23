import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import { normalizeUrl } from "@/lib/url";
import { SITE_URL } from "@/lib/seo";

/**
 * Imports LIVE projects from the company's GitHub account into the Projects collection for approval.
 *
 * A repository is imported only when all of these hold:
 *  - it is not archived and not a fork;
 *  - it has a website address: the repository's "Website" field, or a repository name that is itself a domain;
 *  - that address answers with an HTML page right now;
 *  - no project in the admin already has the same GitHub URL or the same website host.
 *
 * Imported projects are created hidden ("Show on website" off). Creating them runs the normal project hooks,
 * which fetch the site's title, description and favicon and queue the full screenshot capture.
 * Add ?dry=1 to list what would happen without creating anything.
 */

const OWNER = "ddotsmedia";
/** New projects per run: each one fetches a preview, so a run stays well inside the request timeout. */
const MAX_CREATE = 8;

interface Repo {
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  archived: boolean;
  fork: boolean;
  owner: { login: string };
}

const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "").toLowerCase();
const repoKey = (url: string) => url.trim().toLowerCase().replace(/\.git$/, "").replace(/\/$/, "");

function gh(path: string, token: string | undefined) {
  return fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: AbortSignal.timeout(10000),
    cache: "no-store",
  });
}

/** Every repository owned by OWNER that the token can see, plus the public ones. */
async function listRepos(token: string | undefined): Promise<{ repos: Repo[]; privateIncluded: boolean }> {
  const found = new Map<string, Repo>();
  let privateIncluded = false;
  const collect = async (path: string, markPrivate: boolean) => {
    for (let page = 1; page <= 5; page++) {
      const res = await gh(`${path}&page=${page}`, token).catch(() => null);
      if (!res?.ok) return;
      const batch = (await res.json()) as Repo[];
      if (!Array.isArray(batch)) return;
      if (markPrivate) privateIncluded = true;
      for (const repo of batch) {
        if (repo.owner?.login?.toLowerCase() === OWNER) found.set(repoKey(repo.html_url), repo);
      }
      if (batch.length < 100) return;
    }
  };
  if (token) await collect("/user/repos?per_page=100&affiliation=owner,organization_member&sort=pushed", true);
  await collect(`/users/${OWNER}/repos?per_page=100&sort=pushed`, false);
  return { repos: [...found.values()], privateIncluded };
}

/** The repository's website: its "Website" field, or its own name when that is a domain (e.g. "suqly.com"). */
function websiteOf(repo: Repo): string | null {
  const candidates = [repo.homepage?.trim(), /^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(repo.name) ? repo.name : null];
  for (const raw of candidates) {
    if (!raw) continue;
    try {
      const url = normalizeUrl(raw);
      const host = hostOf(url);
      if (new URL(url).protocol === "https:" && host.includes(".") && !host.endsWith("github.com")) return url;
    } catch {
      // not a usable address; try the next candidate
    }
  }
  return null;
}

/** True when the address answers with an HTML page. */
async function isLive(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      headers: { "User-Agent": "Mozilla/5.0 (compatible; DdotsmediaProjectImport/1.0)" },
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    return res.ok && (res.headers.get("content-type") ?? "").includes("text/html");
  } catch {
    return false;
  }
}

/** "abu-dhabi_malayalees.com" -> "Abu dhabi malayalees" */
function titleFromRepo(name: string): string {
  const words = name.replace(/\.[a-z]{2,}$/i, "").replace(/[-_.]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export async function POST(req: NextRequest) {
  const payload = await getPayload({ config: configPromise });
  const { user } = await payload.auth({ headers: req.headers });
  if (user?.role !== "admin") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const dryRun = req.nextUrl.searchParams.get("dry") === "1";
  const token = process.env.GITHUB_IMPORT_TOKEN || process.env.DISPATCH_TOKEN || undefined;

  try {
    const { repos, privateIncluded } = await listRepos(token);
    if (repos.length === 0) {
      return NextResponse.json({ error: "GitHub returned no repositories. Check the token on the server." }, { status: 502 });
    }

    const existing = await payload.find({ collection: "projects", limit: 1000, depth: 0, pagination: false });
    const knownRepos = new Set<string>();
    const knownHosts = new Set<string>();
    for (const doc of existing.docs as { githubUrl?: string | null; liveUrl?: string | null }[]) {
      if (doc.githubUrl) knownRepos.add(repoKey(doc.githubUrl));
      try {
        if (doc.liveUrl) knownHosts.add(hostOf(normalizeUrl(doc.liveUrl)));
      } catch {
        // an old row with a malformed URL cannot match anything
      }
    }
    try {
      knownHosts.add(hostOf(SITE_URL)); // this website is not one of its own projects
    } catch {
      // SITE_URL is always a valid URL in practice
    }

    const alreadyInAdmin: string[] = [];
    const noWebsite: string[] = [];
    const archivedOrFork: string[] = [];
    const candidates: { repo: Repo; url: string }[] = [];
    for (const repo of repos) {
      if (repo.archived || repo.fork) {
        archivedOrFork.push(repo.name);
        continue;
      }
      const url = websiteOf(repo);
      if (knownRepos.has(repoKey(repo.html_url)) || (url && knownHosts.has(hostOf(url)))) {
        alreadyInAdmin.push(repo.name);
        continue;
      }
      if (!url) {
        noWebsite.push(repo.name);
        continue;
      }
      knownHosts.add(hostOf(url)); // two repositories for one site import once
      candidates.push({ repo, url });
    }

    const checked = await Promise.all(candidates.map(async (c) => ({ ...c, live: await isLive(c.url) })));
    const notLive = checked.filter((c) => !c.live).map((c) => ({ repo: c.repo.name, url: c.url }));
    const live = checked.filter((c) => c.live);

    const created: { repo: string; url: string; id: string }[] = [];
    const errors: { repo: string; error: string }[] = [];
    const toCreate = dryRun ? [] : live.slice(0, MAX_CREATE);
    for (const { repo, url } of toCreate) {
      try {
        const doc = await payload.create({
          collection: "projects",
          data: {
            title: titleFromRepo(repo.name),
            liveUrl: url,
            githubUrl: repo.html_url,
            ...(repo.description ? { summary: repo.description.slice(0, 300) } : {}),
            status: "live",
            clientApproved: false, // hidden until someone ticks "Show on website"
          } as never,
        });
        created.push({ repo: repo.name, url, id: String(doc.id) });
      } catch (err) {
        errors.push({ repo: repo.name, error: err instanceof Error ? err.message : String(err) });
      }
    }
    const waiting = live.slice(toCreate.length).map((c) => ({ repo: c.repo.name, url: c.url }));

    return NextResponse.json({
      message: dryRun
        ? `Dry run: ${live.length} live project(s) would be imported. Nothing was created.`
        : `Imported ${created.length} live project(s), hidden until approved. ${waiting.length} more waiting: run again.`,
      repositoriesSeen: repos.length,
      privateRepositoriesIncluded: privateIncluded,
      created,
      waitingForNextRun: waiting,
      errors,
      skipped: { alreadyInAdmin, notLive, noWebsiteSetOnRepository: noWebsite, archivedOrFork },
    });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
