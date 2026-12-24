export const person = { name: "Amr Hytham", title: "AI Applied Engineer" };

export const mainAction = { label: "Tell me about your project", href: "#contact" };

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About", href: "#about" },
];

export const hero = {
  headline: "Have an AI idea? Try it as a small working app before you pay for a full product",
  subline:
    "I build one AI feature into a small app, test it on your own examples, and show you what it gets right and where it struggles.",
  workLink: { label: "See my work", href: "#work" },
};

export type AppStatus = "Urgent review" | "Review" | "Auto-route eligible";

/** What a client reads instead of the app's own status names. */
export const statusLabels: Record<AppStatus, string> = {
  "Urgent review": "Urgent",
  Review: "Needs a person",
  "Auto-route eligible": "Ready to forward",
};

export type TriagedMessage = { id: string; message: string; status: AppStatus; team: string };

/**
 * Real output of Smart Support Triage for 7 of its 29 sample messages
 * (app/sample_messages.csv, run on 2026-12-24). Never edit a status or a team by
 * hand: run the app again and copy what it says.
 */
export const triagedMessages: TriagedMessage[] = [
  {
    id: "s02",
    message: "Can you freeze my card right away?",
    status: "Urgent review",
    team: "Cards",
  },
  {
    id: "s04",
    message: "I've lost my phone and can't log in.",
    status: "Urgent review",
    team: "Account & Identity",
  },
  {
    id: "s06",
    message: "There is a cash withdrawal on my account that wasn't me.",
    status: "Urgent review",
    team: "Cash & ATM",
  },
  {
    id: "s12",
    message: "I need help with my account.",
    status: "Review",
    team: "Account & Identity",
  },
  {
    id: "s17",
    message: "Why is my transfer to my sister still pending?",
    status: "Auto-route eligible",
    team: "Payments & Transfers",
  },
  {
    id: "s21",
    message: "My top-up failed, what went wrong?",
    status: "Auto-route eligible",
    team: "Top-ups",
  },
  {
    id: "s28",
    message: "What exchange rate do you use for euros?",
    status: "Auto-route eligible",
    team: "Fees & FX",
  },
];

export const triagePreview = {
  title: "The same messages, sorted",
  teamHeading: "Suggested team",
  caption: "Sorted by Smart Support Triage. 7 of its 29 sample messages, not from real customers.",
  /** The unsorted order is ours. Narrow screens show fewer. */
  pileOrder: ["s21", "s12", "s17", "s02", "s28", "s06", "s04"],
};
