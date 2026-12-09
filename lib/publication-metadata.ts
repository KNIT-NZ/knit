import { type Publication, publicationTitle, publicationHref, publicationDoiUrl } from "@/content/publications";
import { ORGANISATION_ID, siteUrl } from "@/lib/site";

export function publicationStructuredData(publication: Publication) {
  return {
    "@type": publication.kind === "research-paper" ? "ScholarlyArticle" : "TechArticle",
    "@id": publicationDoiUrl(publication),
    headline: publication.kind === "research-paper" ? publication.title : publicationTitle(publication),
    description: publication.summary,
    identifier: publication.doi,
    version: publication.version,
    datePublished: publication.datePublished,
    creativeWorkStatus: publication.status,
    author: publication.authors.map((author) => ({
      "@type": "Person", name: author.name,
      ...(author.orcid ? { "@id": `https://orcid.org/${author.orcid}`, sameAs: `https://orcid.org/${author.orcid}` } : {}),
      affiliation: author.affiliation === "KNIT" ? { "@id": ORGANISATION_ID } : { "@type": "Organization", name: author.affiliation },
    })),
    publisher: { "@id": ORGANISATION_ID },
    isPartOf: { "@type": "CreativeWorkSeries", name: publication.series },
    url: siteUrl(publicationHref(publication)),
    sameAs: publicationDoiUrl(publication),
    mainEntityOfPage: siteUrl(publicationHref(publication)),
    ...(publication.licence ? { license: publication.licence.url } : {}),
  };
}
