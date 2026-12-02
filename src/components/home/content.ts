export const HERO_WORDS = ["delights", "shines", "amazes", "wows", "impresses"];

/** Teal-tinted panel behind the portrait photos. */
export const PANEL_BG = "radial-gradient(ellipse 120% 100% at 85% 15%, rgba(15, 163, 160, 0.14) 0%, transparent 50%), radial-gradient(ellipse 90% 80% at 15% 85%, rgba(8, 94, 93, 0.1) 0%, transparent 45%), radial-gradient(ellipse 100% 60% at 50% 50%, rgba(46, 211, 196, 0.06) 0%, transparent 55%), #1E2228";

export const HOME_FACTS = [
  {
    title: "[PENDING] projects",
    detail: "Web and mobile, shipped since 2022"
  },
  {
    title: "5 hours to 5 minutes",
    detail: "A client's reporting, on a platform I designed"
  },
  {
    title: "[PENDING] industries",
    detail: "Across [PENDING] clients"
  }
];

/** Order is reading order. `delay` staggers the entrance, bottom row first. */
export const HOME_HELP_AREAS = [
  {
    key: "prototyping",
    label: "Product design and prototyping",
    title: "Working out what to build",
    body: "When a client's process doesn't fit any ready-made tool, I map how their work flows and turn it into a prototype they can click through and react to.",
    linkLabel: "See it in the reporting platform",
    delay: "0.36s"
  },
  {
    key: "ui-ux",
    label: "UI/UX design",
    title: "Requirements into flows",
    body: "When a new requirement comes in, I help the team work out the screens and interactions behind it, often by sketching a few options and comparing them together.",
    linkLabel: "See it in Pocket Support",
    delay: "0.48s"
  },
  {
    key: "front-end",
    label: "Front-end development",
    title: "From phone to desktop",
    body: "On a recent ordering platform, the client's designer had drawn the flows for mobile. I worked alongside him to figure out where each step belonged on web, then built the web and mobile versions on the same design system.",
    linkLabel: "See it in Reo Connect",
    delay: "0s"
  },
  {
    key: "performance",
    label: "Performance",
    title: "Keeping reports quick",
    body: "Some screens show a lot of data at once, so I work with the team to keep those reports quick to load and scroll through.",
    linkLabel: "See it in the reporting platform",
    delay: "0.12s"
  },
  {
    key: "collaboration",
    label: "Collaboration",
    title: "Someone to run ideas past",
    body: "The team often runs an idea for a flow or an interaction past me first, and we work it out together until it's clear. I also enjoy helping newer designers and developers find their feet.",
    linkLabel: undefined,
    delay: "0.24s"
  }
];

export const HOME_STEPS = [
  {
    title: "Understand the work",
    body: "I join the early conversations to learn how your team's work runs today and where it gets stuck, so the flows take shape as the requirements are written up."
  },
  {
    title: "Prototype early",
    body: "I build a working prototype early, so everyone can try real screens and say what fits before the full build starts."
  },
  {
    title: "Build with the team",
    body: "Once the prototype is signed off, I build the front end with the team on a shared design system, so new screens look and behave the same as the product grows."
  }
];
