import type { MetadataRoute } from "next";
import fs from "fs";
import path from "path";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://labgis.it";

// Routes excluded from the sitemap (private or non-indexable pages)
const EXCLUDED_SEGMENTS = new Set(["login"]);

type ChangeFreq =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

const ROUTE_CONFIG: Record<
  string,
  { priority: number; changeFrequency: ChangeFreq }
> = {
  "/": { priority: 1.0, changeFrequency: "monthly" },
  "/servizi": { priority: 0.9, changeFrequency: "monthly" },
  "/chi-siamo": { priority: 0.8, changeFrequency: "monthly" },
  "/contatti": { priority: 0.7, changeFrequency: "monthly" },
};

const DEFAULT_CONFIG = { priority: 0.6, changeFrequency: "monthly" as const };

function collectRoutes(dir: string, base: string): string[] {
  const routes: string[] = [];

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const name = entry.name;

    // Skip hidden files, macOS metadata, route groups, parallel/intercepting slots
    if (
      name.startsWith(".") ||
      name.startsWith("_") ||
      name.startsWith("(") ||
      name.startsWith("@")
    ) {
      continue;
    }

    const fullPath = path.join(dir, name);

    if (entry.isDirectory()) {
      if (EXCLUDED_SEGMENTS.has(name)) continue;
      routes.push(...collectRoutes(fullPath, `${base}/${name}`));
    } else if (name === "page.tsx" || name === "page.ts" || name === "page.js") {
      routes.push(base === "" ? "/" : base);
    }
  }

  return routes;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const appDir = path.join(process.cwd(), "src", "app");
  const routes = collectRoutes(appDir, "");

  return routes.map((route) => {
    const config = ROUTE_CONFIG[route] ?? DEFAULT_CONFIG;
    return {
      url: `${BASE_URL}${route}`,
      lastModified: new Date(),
      changeFrequency: config.changeFrequency,
      priority: config.priority,
    };
  });
}
