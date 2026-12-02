import type { Metadata } from "next";

export const SITE_URL = "https://www.knit.nz";
export const CONTACT_EMAIL = "brendan@knit.nz";
export const SITE_DESCRIPTION = "Independent civic technology and research from Aotearoa New Zealand.";
export const ORGANISATION_ID = `${SITE_URL}/#organisation`;
export const FOUNDER_ID = "https://orcid.org/0009-0004-0425-7214";

export function siteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const canonical = siteUrl(path);
  return {
    title, description,
    alternates: { canonical, types: { "application/rss+xml": siteUrl("/rss.xml") } },
    openGraph: {
      type: "website", siteName: "KNIT", locale: "en_NZ", title: `knit · ${title}`,
      description, url: canonical,
      images: [{ url: siteUrl("/logo-horizontal.png"), width: 1623, height: 614, alt: "KNIT" }],
    },
    twitter: { card: "summary", title: `knit · ${title}`, description, images: [siteUrl("/logo-horizontal.png")] },
  };
}

export function jsonLd(value: object): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export const organisation = {
  "@type": "Organization",
  "@id": ORGANISATION_ID,
  name: "KNIT",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  logo: siteUrl("/logo-horizontal.png"),
  email: CONTACT_EMAIL,
  founder: { "@id": FOUNDER_ID },
  sameAs: ["https://github.com/KNIT-NZ"],
};

export const founder = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: "Brendan McBryde",
  sameAs: [FOUNDER_ID],
  affiliation: { "@id": ORGANISATION_ID },
};
