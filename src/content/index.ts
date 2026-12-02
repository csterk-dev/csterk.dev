import { projects, writing } from "@velite";
import { SITE_NAV_LINKS, SITE_WRITING_NAV_LINK } from "../constants/site.config";

/** Drafts show in development only, so a post can be previewed before it is published. */
const showDrafts = process.env.NODE_ENV === "development";

export const publishedProjects = projects;

export const publishedWriting = writing.filter((post) => showDrafts || !post.draft);

/** Writing is hidden everywhere (nav, home section, routes, sitemap) until at least one post is published. */
export const hasPublishedWriting = publishedWriting.length > 0;

/** Nav links in page order: Writing sits before Contact when it exists. */
export const getSiteNavLinks = (): LinkItem[] => {
  const links = [...SITE_NAV_LINKS];
  if (hasPublishedWriting) links.splice(links.length - 1, 0, SITE_WRITING_NAV_LINK);
  return links;
};
