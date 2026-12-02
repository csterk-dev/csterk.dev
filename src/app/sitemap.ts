import type { MetadataRoute } from "next";
import { projects as allProjects } from "@velite";
import { BASE_URL } from "../constants/site.config";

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
  }))
];

export default sitemap;
