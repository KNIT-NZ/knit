import { publications, publicationHref, publicationTitle } from "@/content/publications";
import { siteUrl, SITE_DESCRIPTION } from "@/lib/site";

export const dynamic = "force-static";
function xml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export function GET(): Response {
  const ordered = [...publications].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  const items = ordered.map((publication) => `<item>
    <title>${xml(publicationTitle(publication))}</title>
    <link>${xml(siteUrl(publicationHref(publication)))}</link>
    <guid isPermaLink="false">${xml(publication.doi)}</guid>
    <pubDate>${new Date(`${publication.datePublished}T00:00:00Z`).toUTCString()}</pubDate>
    <description>${xml(publication.summary)}</description>
    <category>${xml(publication.series)}</category>
  </item>`).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>KNIT Publications</title><link>${siteUrl("/publications")}</link>
<description>${xml(SITE_DESCRIPTION)}</description><language>en-nz</language>
<atom:link href="${siteUrl("/rss.xml")}" rel="self" type="application/rss+xml"/>
${items}
</channel></rss>`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
