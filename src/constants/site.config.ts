/*
 * Site Config Constants
 * This file contains constants used to change the dashboard's name, metadata & any other UI values 
 * that should be appear consistent throughout the app.
 */



/*
 * Global site metadata: 
 */
export const SITE_NAME = "csterk.dev";
export const SITE_NAME_TEMPLATE = `%s | ${SITE_NAME}`;
export const SITE_OWNER = "Chris Sterkenburg";

export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.csterk.dev";

/*
 * Internal site hrefs: 
 */
export const SITE_HOME_URL = "/";

/*
 * External company links: 
 */
export const SOCIALS_LINKEDIN_URL = "https://www.linkedin.com/in/chris-sterkenburg";
export const SOCIALS_GITHUB_URL = "https://github.com/csterk-dev";
export const STERK_LABS_URLS = "https://sterklabs.com.au";

/**
 * Header nav links, one per home section. They are hash links so they work from any page.
 * The Writing link is added in `src/content` only when a post is published.
 */
export const SITE_NAV_LINKS: LinkItem[] = [
  {
    key: "work",
    label: "Work",
    href: "/#work"
  },
  {
    key: "about",
    label: "About",
    href: "/#about"
  },
  {
    key: "contact",
    label: "Contact",
    href: "/#contact"
  }
];

export const SITE_WRITING_NAV_LINK: LinkItem = {
  key: "writing",
  label: "Writing",
  href: "/#writing"
};

export const SITE_CONTACT_EMAIL = "hello@sterklabs.com.au";


export const DEFAULT_SEO_CONFIG = {
  canonical: BASE_URL,
  description: "Product designer and lead front-end developer on the Gold Coast. I get to know your team's work, then design the software and build its front end.",
  title: "Chris Sterkenburg | Product designer and front-end developer",
  ogImage: {
    url: `${BASE_URL}/static/images/og/home.png`,
    width: 1200,
    height: 630
  }
};


/** Structured data for the website (WebSite schema). */
export const WEBSITE_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: BASE_URL,
  description: DEFAULT_SEO_CONFIG.description,
  author: {
    "@type": "Person",
    name: SITE_OWNER
  }
};


/** Structured data for Chris Sterkenburg (Person schema). */
export const PERSON_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_OWNER,
  url: BASE_URL,
  image: `${BASE_URL}/static/images/chris-avatar-teal.png`,
  jobTitle: "Product designer and lead front-end developer",
  description: "Product designer and lead front-end developer on the Gold Coast, with a double degree in Computer Science and Creative Industries (Music & Sound). Specialises in React, TypeScript, Next.js and modern web technologies.",
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Queensland University of Technology"
  },
  knowsAbout: [
    "React",
    "TypeScript",
    "JavaScript",
    "Next.js",
    "UI/UX Design",
    "Chakra UI",
    "Web Development",
    "Front-End Development",
    "Design Systems",
    "Node.js",
    "PostgreSQL",
    "AWS"
  ],
  sameAs: [
    SOCIALS_LINKEDIN_URL,
    SOCIALS_GITHUB_URL
  ]
};