import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/dashboard/", "/students/soh"],
    },
    sitemap: "https://www.pwioi.club/sitemap.xml",
  };
}
