import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/donate/payment", "/donate/success"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
