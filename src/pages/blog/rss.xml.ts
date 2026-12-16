import type { APIRoute } from "astro";
import { getPosts } from "../../data/blog";
import { SITE } from "../../data/site";

export const prerender = true;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const GET: APIRoute = async ({ site }) => {
  const base = site?.toString().replace(/\/$/, "") ?? SITE.siteUrl;
  const posts = (await getPosts()).filter((p) => !p.data.draft);

  const items = posts
    .map((p) => {
      const url = `${base}/blog/${p.id}`;
      return `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${esc(p.data.description)}</description>
      <pubDate>${p.data.pubDate.toUTCString()}</pubDate>
    </item>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(SITE.name)} — Blog</title>
    <link>${base}/blog</link>
    <description>Notes on building AI agents, automation, and full-stack apps.</description>
${items}
  </channel>
</rss>`;

  return new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
