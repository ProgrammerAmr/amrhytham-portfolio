export const person = { name: "Amr Hytham", title: "AI Applied Engineer" };

export const mainAction = { label: "Tell me about your project", href: "#contact" };

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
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

export type Clip = { src: string; description: string };

export const selectedWork = {
  title: "Selected work",
  triage: {
    name: "Smart Support Triage",
    summary:
      "Reads customer messages, suggests who should handle each one, and flags the urgent ones for a person.",
    link: {
      label: "See it on GitHub",
      href: "https://github.com/ProgrammerAmr/intent-system-for-Customer-support-",
    },
    /** Real app output, from the same run as `triagedMessages`. The reason is the app's own words. */
    example: {
      id: "s03",
      message: "There's a payment on my statement I don't recognise from a shop in Lisbon.",
      status: "Urgent review",
      team: "Cards",
      reason: "Says the customer does not recognise something.",
    } satisfies TriagedMessage & { reason: string },
    exampleCaption: "A sample message, not from a real customer.",
    result: "It chose the right team for 97.1% of 3,080 messages.",
    conditions: "Tested on a public collection of banking messages, not a real company's inbox.",
  },
  counter: {
    name: "Smart Object Counter",
    summary: "Counts the vehicles that cross a line you draw on a recorded video.",
    result:
      "On one 30-second clip, its total matched a person's count: 25 vehicles. A closer check showed it missed at least two and counted at least two extra, so the mistakes evened out. That clip was also used while making the app. New videos are not measured yet.",
    /** Add a clip here when there is one. Without it the card is text only. */
    media: null as Clip | null,
  },
};

/** Facts come from docs/POSITIONING.md. Change them there first. */
export const servicesSection = {
  title: "What I can build for you",
  services: [
    {
      name: "Sort incoming messages",
      forYou: "For you if a small team reads your customer messages and forwards them by hand.",
      youGet: [
        "A simple app. You give it a file of messages, and it suggests who should handle each one.",
        "Urgent or unclear messages are flagged, so a person reads them.",
        "A short report of how often it was right on your own examples.",
      ],
      youSend:
        "Sample messages with private details removed, and your list of teams or categories.",
      notIncluded: "Automatic replies, fraud detection, or decisions without a person.",
      project: { label: "See the message sorting project", href: "#smart-support-triage" },
    },
    {
      name: "Count what happens in a video",
      forYou: "For you if you count vehicles by watching recorded video.",
      youGet: [
        "Your video, with each counted vehicle marked.",
        "The counts in a file you can open as a spreadsheet.",
        "A comparison with a hand count on your own clip.",
      ],
      youSend: "Sample video from a camera that stays in one place, and permission to use it.",
      notIncluded: "Live cameras, face recognition, or reading number plates.",
      project: { label: "See the vehicle counting project", href: "#smart-object-counter" },
    },
  ],
  otherIdea: {
    before: "Have a different idea? ",
    link: { label: "Tell me about it", href: mainAction.href },
    after: ", and I'll say honestly whether a small app can test it.",
  },
};
