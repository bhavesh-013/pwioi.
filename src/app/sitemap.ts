import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.pwioi.club";
  const routes = [
    "",
    "/campuses",
    "/campuses/bengaluru",
    "/campuses/noida",
    "/campuses/pune",
    "/campuses/lucknow",
    "/events",
    "/academics",
    "/campus-life",
    "/gallery",
    "/clubs",
    "/rockstars",
    "/leaderboard",
    "/holidays",
    "/external_scholarship",
    "/startup_grants",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-30"),
  }));
}
