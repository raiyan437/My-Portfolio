import type { APIRoute } from "astro";
import { SITE_CONFIG } from "../config/site";
import { getBaseUrl } from "../utils/base";

export const GET: APIRoute = () => {
  const sitemap = getBaseUrl() === "/" ? `\nSitemap: ${SITE_CONFIG.url}sitemap-index.xml\n` : "";
  return new Response("User-agent: *\nAllow: /\n" + sitemap, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
