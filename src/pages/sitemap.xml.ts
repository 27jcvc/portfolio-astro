import { locales } from "../data/locales";
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const urls = Object.values(locales).map(({ path }) => `  <url><loc>${new URL(path, site)}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`, { headers: { "Content-Type": "application/xml" } });
};
