export const HERO_WORDS = ["delights", "shines", "amazes", "wows", "impresses"];

/** Teal-tinted panel behind the portrait photos. */
export const PANEL_BG = "radial-gradient(ellipse 120% 100% at 85% 15%, rgba(15, 163, 160, 0.14) 0%, transparent 50%), radial-gradient(ellipse 90% 80% at 15% 85%, rgba(8, 94, 93, 0.1) 0%, transparent 45%), radial-gradient(ellipse 100% 60% at 50% 50%, rgba(46, 211, 196, 0.06) 0%, transparent 55%), #1E2228";

export const HOME_FACTS = [
  {
    title: "4 years",
    detail: "Shipping web and mobile products since 2022"
  },
  {
    title: "5 hours to 5 minutes",
    detail: "A client's reporting, on a platform I designed"
  },
  {
    title: "10 industries",
    detail: "Across 15 clients"
  }
];

/** Order is reading order. `delay` staggers the entrance: the top two cards, then the bottom three. */
export const HOME_HELP_AREAS = [
  {
    key: "prototyping",
    label: "Product design and prototyping",
    title: "Working out what to build",
    body: "When a client's process doesn't fit any ready-made tool, I map how their work flows and turn it into a prototype they can click through and react to.",
    linkLabel: "See it in the reporting platform",
    delay: "0s"
  },
  {
    key: "ui-ux",
    label: "UI/UX design",
    title: "Requirements into flows",
    body: "When a new requirement comes in, I help the team work out the screens and interactions behind it, often by sketching a few options and comparing them together.",
    linkLabel: "See it in Pocket Support",
    delay: "0.12s"
  },
  {
    key: "front-end",
    label: "Front-end development",
    title: "From phone to desktop",
    body: "On a recent ordering platform, the client's designer had drawn the flows for mobile. I worked alongside him to figure out where each step belonged on web, then built the web and mobile versions on the same design system.",
    linkLabel: "See it in Reo Connect",
    delay: "0.45s"
  },
  {
    key: "performance",
    label: "Performance",
    title: "Keeping reports quick",
    body: "Some screens show a lot of data at once, so I work with the team to keep those reports quick to load and scroll through.",
    linkLabel: "See it in the reporting platform",
    delay: "0.57s"
  },
  {
    key: "collaboration",
    label: "Collaboration",
    title: "Someone to run ideas past",
    body: "The team often runs an idea for a flow or an interaction past me first, and we work it out together until it's clear. I also enjoy helping newer designers and developers find their feet.",
    linkLabel: undefined,
    delay: "0.69s"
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

export type WorkItem = {
  key: string;
  title: string;
  tags: string[];
  body: string;
  image?: {
    src: string;
    alt: string;
  };
  /** The product itself, for the "next case study" row at the foot of another study. Falls back to `image`. */
  studyImage?: {
    src: string;
    alt: string;
    fit?: "cover" | "contain";
  };
  /** Internal case study route or external URL. Without one the card is not a link. */
  href?: string;
  linkLabel?: string;
};

/** The two feature rows. The second sits mirrored on desktop. */
export const WORK_FEATURED: WorkItem[] = [
  {
    key: "pocket-support",
    title: "Pocket Support",
    tags: ["Product design", "NDIS", "iOS, Android and web"],
    body: "An NDIS coordination app and provider portal. I was the product designer and built most of the front end with the USE team. The app ran from 2022 until it was retired in 2026.",
    image: {
      src: "/static/images/work/pocket.png",
      alt: "Pocket Support home page"
    },
    studyImage: {
      src: "/static/images/projects/pocket-support/hero-portal-and-app.png",
      alt: "The Pocket Support provider portal and app",
      fit: "contain"
    },
    href: "/projects/pocket-support",
    linkLabel: "Read the story"
  },
  {
    key: "use-software",
    title: "USE Software website",
    tags: ["Design system", "Web", "Print"],
    body: "The website for the company I work at. I designed it and keep building on it, from the design system through to the print pieces that go with it.",
    image: {
      src: "/static/images/work/use-software-home.png",
      alt: "USE Software home page"
    },
    href: "/projects/use-software-rebrand",
    linkLabel: "Read the story"
  }
];

/** Write-ups still to come: the screen shows an "In progress" panel. */
export const WORK_IN_PROGRESS: WorkItem[] = [
  {
    key: "reo-connect",
    title: "Reo Connect",
    tags: ["Front-end development", "Web and mobile"],
    body: "A platform where concreters order materials for a job. I worked with the client's designer and built the web and mobile versions together."
  },
  {
    key: "reporting-platform",
    title: "A reporting platform",
    tags: ["Product design", "Prototyping", "Data"],
    body: "Reporting software for a business whose process no ready-made product fitted. I designed it and helped build it with the team. Reports that took five hours now take about five minutes."
  }
];

export const WORK_MORE: WorkItem[] = [
  {
    key: "jukebox",
    title: "R-Jukebox",
    tags: ["Raspberry Pi", "Web", "Side project"],
    body: "My answer to being the office DJ: a Raspberry Pi jukebox anyone on the Wi-Fi can queue songs to from their own device.",
    image: {
      src: "/static/images/work/jukebox.png",
      alt: "R-Jukebox now playing screen"
    },
    href: "/projects/jukebox",
    linkLabel: "Read the story"
  },
  {
    key: "new-leaf",
    title: "New Leaf Allied Health",
    tags: ["Sterk Labs", "Web", "Copywriting"],
    body: "A website for Makayla's occupational therapy practice on the Gold Coast, written to sound like her.",
    image: {
      src: "/static/images/work/new-leaf.png",
      alt: "New Leaf Allied Health home page"
    },
    href: "https://www.sterklabs.com.au/work/new-leaf-allied-health",
    linkLabel: "Read the case study on Sterk Labs"
  }
];

export const ABOUT_PARAGRAPHS = [
  "Growing up as a musician and filmmaker, I always had a creative spark, and it led me into graphics, multimedia and eventually code. Music and film let me craft experiences people hear and watch, and code is the medium I use now to craft ones people use.",
  "Video games were part of it the whole way: I wanted to know how they were made and what happened behind the scenes, and that pushed me to learn how software works. I studied Computer Science and Creative Industries at QUT.",
  "Since 2022 I've been at USE Software, where I now lead front-end development. Over the past year I've moved further into design across the whole product, from the first flows through to the marketing site and its copywriting.",
  "At work, people often bring me a requirement and ask for my perspective. Sometimes we think it through together there and then, and other times I sketch up a few options first, which I enjoy as much as the build.",
  "Outside work I play drums and train at the gym. When I get the chance I'm out on the motorbike around South-East Queensland and Northern NSW, or dabbling in film."
];

export const ABOUT_CREDENTIALS = [
  {
    year: "2026",
    title: "Google Analytics certification",
    issuer: "Google Skillshop"
  },
  {
    year: "2022",
    title: "Double degree, IT (Computer Science) and Creative Industries (Music & Sound)",
    issuer: "QUT"
  },
  {
    year: "2018",
    title: "Diploma in Music Performance (AMusA), drums",
    issuer: "RSL"
  },
  {
    year: "2018",
    title: "Certificate III in Screen and Media",
    issuer: "Workskills"
  }
];

export const TESTIMONIAL = {
  quote: "Chris understood my vision and brought it to life beautifully.",
  support: "…his ability to translate my ideas into a cohesive and meaningful digital presence has been invaluable.",
  name: "Makayla Mutton",
  role: "Founder and Occupational Therapist, New Leaf Allied Health",
  logo: {
    src: "/static/logos/new-leaf-allied-health.svg",
    alt: "New Leaf Allied Health logo"
  }
};
