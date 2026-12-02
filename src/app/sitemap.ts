import type { MetadataRoute } from "next";
import { projects as allProjects } from "@velite";
import { BASE_URL } from "../constants/site.config";
import { hasPublishedWriting, publishedWriting } from "../content";

const sitemap = (): MetadataRoute.Sitemap => [
  {
    url: BASE_URL,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1.0
  },
  ...allProjects.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    lastModified: project.date ? new Date(project.date) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8
  })),
  ...(hasPublishedWriting ?
    [
      {
        url: `${BASE_URL}/writing`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.7
      },
      ...publishedWriting.map((post) => ({
        url: `${BASE_URL}/writing/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "monthly" as const,
        priority: 0.7
      }))
    ] :
    [])
];

export default sitemap;
