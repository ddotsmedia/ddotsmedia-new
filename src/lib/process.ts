import { FileText, Hammer, MessagesSquare, Rocket, type LucideIcon } from "lucide-react";

export interface ProcessStep {
  icon: LucideIcon;
  title: string;
  body: string;
  /** What the client has in hand when the step ends. */
  outcome: string;
  details: string[];
}

/** The four steps every project follows. Used on the homepage and on /how-we-work. */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    icon: MessagesSquare,
    title: "We talk it through",
    body: "A call, WhatsApp chat or meeting about what you need, who will use it and your timeline.",
    outcome: "A shared understanding of what is needed",
    details: [
      "What the website, app or system has to do",
      "Who will use it, and how",
      "When you need it live",
    ],
  },
  {
    icon: FileText,
    title: "You get a quote",
    body: "A written quote with scope, timeline and price, so you know exactly what you're getting.",
    outcome: "A written quote",
    details: ["Scope: what is included", "Timeline: when each part is due", "Price: what it costs"],
  },
  {
    icon: Hammer,
    title: "We design and build it",
    body: "In stages, with regular progress updates so you can see it take shape.",
    outcome: "Work you can see at each stage",
    details: ["Design first, then build", "Delivered in stages", "Regular progress updates"],
  },
  {
    icon: Rocket,
    title: "Launch and support",
    body: "We put it live, show your team how to use it and stay available for support afterwards.",
    outcome: "A live product and a team that knows how to use it",
    details: ["We put it live", "We show your team how to use it", "We stay available for support"],
  },
];
