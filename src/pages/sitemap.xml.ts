import type { APIRoute } from "astro";
import { getPosts } from "../data/blog";

export const prerender = true;

const staticPaths = [
  "/",
  "/minimal",
  "/privacy",
  "/blog",
  "/thanks",
  "/projects/scentance",
  "/projects/stock-salt",
  "/projects/office-pal",
  "/projects/speehive-social",
  "/projects/expence-hive",
  "/projects/linear-ai-agent",
  "/projects/asana-coding-agent",
];

export const GET: APIRoute = async ({ site }) => {
  const base =
    site?.toString().replace(/\/$/, "") ?? "https://shameel.dev";

  // Blog posts are picked up automatically; drafts are excluded.
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const postUrls = posts.map((p) => {
    const lastmod = (p.data.updatedDate ?? p.data.pubDate).toISOString().slice(0, 10);
    return `  <url><loc>${base}/blog/${p.id}</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>`;
  });

  const urls = staticPaths
    .map(
      (p) =>
        `  <url><loc>${base}${p}</loc><changefreq>weekly</changefreq><priority>${p === "/" ? "1.0" : "0.7"}</priority></url>`,
    )
    .concat(postUrls)
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "max-age=3600",
    },
  });
};
