import type { Metadata } from "next";

export const SITE_URL = "https://www.knit.nz";
export const CONTACT_EMAIL = "brendan@knit.nz";
export const SITE_DESCRIPTION = "Independent civic technology and research from Aotearoa New Zealand.";
export const TRUST_LEGAL_NAME = "Knit Aotearoa Charitable Trust";
export const TRUST_INCORPORATION_NUMBER = "70001294";
export const TRUST_NZBN = "9429054145818";
export const TRUST_REGISTER_URL = "https://charitabletrusts.companiesoffice.govt.nz/entity/?id=942678db-4de8-f111-84e9-70a8a5555412";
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
  legalName: TRUST_LEGAL_NAME,
  identifier: [
    { "@type": "PropertyValue", propertyID: "NZ charitable trust incorporation number", value: TRUST_INCORPORATION_NUMBER },
    { "@type": "PropertyValue", propertyID: "NZBN", value: TRUST_NZBN },
  ],
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  logo: siteUrl("/logo-horizontal.png"),
  email: CONTACT_EMAIL,
  founder: { "@id": FOUNDER_ID },
  sameAs: ["https://github.com/KNIT-NZ", TRUST_REGISTER_URL],
};

export const founder = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: "Brendan McBryde",
  sameAs: [FOUNDER_ID],
  affiliation: { "@id": ORGANISATION_ID },
};
