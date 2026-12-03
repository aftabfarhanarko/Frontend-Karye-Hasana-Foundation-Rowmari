import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/site";
import { getAllActivities, getAllAdvisors, getAllStories } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/donate`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/qard-hasana`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/financial-reports`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/donors`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/committee`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/activities`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/notices`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/gallery`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/beneficiary-stories`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/advisors`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/account`, changeFrequency: "monthly", priority: 0.65 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const activityEntries: MetadataRoute.Sitemap = getAllActivities().map((item) => ({
    url: `${SITE_URL}/activities/${item.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const storyEntries: MetadataRoute.Sitemap = getAllStories().map((item) => ({
    url: `${SITE_URL}/beneficiary-stories/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const advisorEntries: MetadataRoute.Sitemap = getAllAdvisors().map((item) => ({
    url: `${SITE_URL}/advisors/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [...staticRoutes, ...activityEntries, ...storyEntries, ...advisorEntries];
}
