import { articles } from "@/lib/content";
import { site } from "@/lib/site";
export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
export function GET() {
  const items = articles.map((a) => `    <item><title>${esc(a.title)}</title><link>${site.url}${a.path}</link><description>${esc(a.dek)}</description><pubDate>${new Date(a.updated).toUTCString()}</pubDate><guid>${site.url}${a.path}</guid></item>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(site.name)}</title><link>${site.url}</link><description>${esc(site.description)}</description>\n${items}\n</channel></rss>`, { headers: { "Content-Type": "application/rss+xml" } });
}
