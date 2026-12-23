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
 *  - it has a website address: the repository's "Website" field, a repository name that is itself a domain,
 *    or an address found in its README / deploy config whose domain matches the repository name;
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

/** A usable https address, or null. */
function cleanUrl(raw: string | null | undefined): string | null {
  if (!raw?.trim()) return null;
  try {
    const url = normalizeUrl(raw.trim());
    const host = hostOf(url);
    if (new URL(url).protocol === "https:" && host.includes(".") && !host.endsWith("github.com")) return url;
  } catch {
    // not a usable address
  }
  return null;
}

/** The repository's website: its "Website" field, or its own name when that is a domain (e.g. "suqly.com"). */
function websiteOf(repo: Repo): { url: string; foundIn: string } | null {
  const fromField = cleanUrl(repo.homepage);
  if (fromField) return { url: fromField, foundIn: "Website field" };
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(repo.name)) {
    const fromName = cleanUrl(repo.name);
    if (fromName) return { url: fromName, foundIn: "repository name" };
  }
  return null;
}

/** Files that usually name the production domain. */
const DISCOVERY_FILES = ["README.md", ".env.example", "package.json", ".github/workflows/deploy.yml"];
/** Words too common to tie a domain to a repository. */
const GENERIC_WORDS = new Set(["platform", "community", "website", "healthcare", "dashboard", "desktop", "business", "portal", "project", "application", "frontend", "backend", "service", "services", "management"]);
const DOMAIN_RE = /(?:https?:\/\/)?((?:[a-z0-9-]+\.)+(?:com|ae|net|org|in|io|app|co|me|info|online|store|shop|tech|dev))\b/gi;

/**
 * Looks for the repository's own domain in its README and config files. A domain counts only when it
 * contains the repository's name (score 2) or one of its distinctive words (score 1), so links to
 * third-party sites are ignored. Returns the best match, or null.
 */
async function discoverWebsite(
  repo: Repo,
  token: string | undefined,
  ctx: { selfHost: string; rateLimited: number }
): Promise<{ url: string; foundIn: string } | null> {
  const key = repo.name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const words = repo.name.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 7 && !GENERIC_WORDS.has(w));
  let best: { host: string; score: number; count: number; file: string } | null = null;
  const seen = new Map<string, { score: number; count: number; file: string }>();

  await Promise.all(
    DISCOVERY_FILES.map(async (file) => {
      try {
        // Public repositories: the raw file host needs no token and has no API rate limit.
        let res = await fetch(`https://raw.githubusercontent.com/${OWNER}/${repo.name}/HEAD/${file}`, {
          signal: AbortSignal.timeout(8000),
          cache: "no-store",
        });
        // Private repositories (raw answers 404): the API, when the server token can read them.
        if (!res.ok && token) {
          res = await fetch(`https://api.github.com/repos/${OWNER}/${repo.name}/contents/${file}`, {
            headers: {
              Accept: "application/vnd.github.raw",
              "X-GitHub-Api-Version": "2022-11-28",
              Authorization: `Bearer ${token}`,
            },
            signal: AbortSignal.timeout(8000),
            cache: "no-store",
          });
          if (res.status === 403 || res.status === 429) ctx.rateLimited += 1;
        }
        if (!res.ok) return;
        const text = (await res.text()).slice(0, 200_000);
        for (const match of text.matchAll(DOMAIN_RE)) {
          let host = match[1].toLowerCase().replace(/^www\./, "");
          if (host.endsWith("example.com") || host.endsWith("github.com") || host.endsWith("githubusercontent.com")) continue;
          // "app.shop.com" and "media.shop.com" both mean the site "shop.com"; our own subdomains are sites in themselves.
          const apex = host.split(".").slice(-2).join(".");
          if (apex !== ctx.selfHost) host = apex;
          if (host === ctx.selfHost) continue;
          const core = host.replace(/\.[a-z]{2,}$/, "").replace(/[^a-z0-9]/g, "");
          const score = key.length >= 4 && (core.includes(key) || (core.length >= 8 && key.includes(core))) ? 2 : words.some((w) => core.includes(w)) ? 1 : 0;
          if (score === 0) continue;
          const entry = seen.get(host) ?? { score, count: 0, file };
          entry.count += 1;
          seen.set(host, entry);
        }
      } catch {
        // a missing or unreadable file just contributes nothing
      }
    })
  );

  for (const [host, entry] of seen) {
    if (!best || entry.score > best.score || (entry.score === best.score && entry.count > best.count)) best = { host, ...entry };
  }
  if (!best) return null;
  const url = cleanUrl(best.host);
  return url ? { url, foundIn: best.file } : null;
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
    const ctx = { selfHost: "", rateLimited: 0 };
    try {
      ctx.selfHost = hostOf(SITE_URL);
      knownHosts.add(ctx.selfHost); // this website is not one of its own projects
    } catch {
      // SITE_URL is always a valid URL in practice
    }

    const alreadyInAdmin: string[] = [];
    const noWebsite: string[] = [];
    const archivedOrFork: string[] = [];
    const candidates: { repo: Repo; url: string; foundIn: string }[] = [];
    const active: Repo[] = [];
    for (const repo of repos) {
      if (repo.archived || repo.fork) archivedOrFork.push(repo.name);
      else if (knownRepos.has(repoKey(repo.html_url))) alreadyInAdmin.push(repo.name);
      else active.push(repo);
    }
    // Website field or name first; otherwise look inside the repository. Eight repositories at a time.
    const sites: ({ url: string; foundIn: string } | null)[] = [];
    for (let i = 0; i < active.length; i += 8) {
      const batch = active.slice(i, i + 8);
      sites.push(...(await Promise.all(batch.map(async (repo) => websiteOf(repo) ?? (await discoverWebsite(repo, token, ctx))))));
    }
    active.forEach((repo, i) => {
      const site = sites[i];
      if (!site) {
        noWebsite.push(repo.name);
      } else if (knownHosts.has(hostOf(site.url))) {
        alreadyInAdmin.push(repo.name);
      } else {
        knownHosts.add(hostOf(site.url)); // two repositories for one site import once
        candidates.push({ repo, ...site });
      }
    });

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
    const waiting = live.slice(toCreate.length).map((c) => ({ repo: c.repo.name, url: c.url, foundIn: c.foundIn }));

    return NextResponse.json({
      message: dryRun
        ? `Dry run: ${live.length} live project(s) would be imported. Nothing was created.`
        : `Imported ${created.length} live project(s), hidden until approved. ${waiting.length} more waiting: run again.`,
      repositoriesSeen: repos.length,
      privateRepositoriesIncluded: privateIncluded,
      ...(ctx.rateLimited > 0 ? { warning: `GitHub refused ${ctx.rateLimited} file read(s) (rate limit or token scope). Some websites may have been missed.` } : {}),
      created,
      [dryRun ? "wouldImport" : "waitingForNextRun"]: waiting,
      errors,
      skipped: { alreadyInAdmin, notLive, noWebsiteFound: noWebsite, archivedOrFork },
    });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
