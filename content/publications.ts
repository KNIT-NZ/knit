export const publicationSeries = [
  "KNIT Research Papers",
  "KNIT Working Drafts",
  "KNIT Working Papers",
  "KNIT Technical Reports",
] as const;

export type PublicationSeries = (typeof publicationSeries)[number];

export type PublicationAuthor = {
  name: string;
  affiliation: string;
  orcid?: string;
};

export type Publication = {
  slug: string;
  identifier: string;
  series: PublicationSeries;
  title: string;
  summary: string;
  authors: readonly PublicationAuthor[];
  datePublished: string;
  version: string;
  status: string;
  reviewStatus?: string;
  kind?: "research-paper";
  institution?: string;
  doi: string;
  repositoryUrl?: string;
  versionedTextUrl: string;
  contributionUrl?: string;
  licence?: { label: string; url: string };
  project?: { title: string; href: string };
};

export const publications: readonly Publication[] = [
  {
    slug: "research-005",
    identifier: "KNIT Research Paper 005",
    series: "KNIT Research Papers",
    title: "When Reasons Change: Historical Fidelity and AI-Assisted Policy Reassessment",
    summary: "An empirical study of whether generative AI preserves the scope of historical policy judgements when recovering institutional reasons and applying them to successor decisions. Using New Zealand’s first emissions budgets, it examines how a misrepresented historical reason can persist in later advice even when core procedural safeguards are preserved.",
    authors: [{"name": "Brendan McBryde", "affiliation": "KNIT", "orcid": "0009-0004-0425-7214"}],
    datePublished: "2026-12-20",
    version: "1.0",
    status: "Published research paper",
    reviewStatus: "Independent research paper; not peer reviewed",
    kind: "research-paper",
    institution: "KNIT Aotearoa Charitable Trust",
    doi: "10.5281/zenodo.25465072",
    versionedTextUrl: "https://zenodo.org/records/25465072",
    licence: {"label": "CC BY 4.0", "url": "https://creativecommons.org/licenses/by/4.0/"},
  },
  {
    slug: "research-004",
    identifier: "KNIT Research Paper 004",
    series: "KNIT Research Papers",
    title: "Assuring Institutional Listening: From Computational Performance to Policy Consideration in AI-Assisted Public Consultation",
    summary: "Research on the assurance of AI-assisted public consultation, examining the relationship between computational performance and the consideration of public submissions in policy decisions.",
    authors: [{"name": "Brendan McBryde", "affiliation": "KNIT", "orcid": "0009-0004-0425-7214"}],
    datePublished: "2026-12-09",
    version: "1.0",
    status: "Published research paper",
    kind: "research-paper",
    institution: "KNIT Aotearoa Charitable Trust",
    doi: "10.5281/zenodo.25026109",
    versionedTextUrl: "https://zenodo.org/records/25026109",
    licence: {"label": "CC BY 4.0", "url": "https://creativecommons.org/licenses/by/4.0/"},
  },
  {
    slug: "wd-0000",
    identifier: "KNIT WD-0000",
    series: "KNIT Working Drafts",
    title: "Authority-Aware AI",
    summary:
      "A specification for advisory AI systems reasoning over bounded, declared corpora of institutional texts. It establishes seventeen requirements and a framework for assessing textual integrity, source admissibility, semantic fidelity and evidential sufficiency.",
    authors: [
      { name: "Brendan McBryde", affiliation: "KNIT", orcid: "0009-0004-0425-7214" },
    ],
    datePublished: "2026-11-26",
    version: "0.6.1",
    status: "Public working draft",
    reviewStatus: "Not peer reviewed; not a standard",
    doi: "10.5281/zenodo.24546015",
    repositoryUrl: "https://github.com/KNIT-NZ/authority-aware-ai",
    versionedTextUrl: "https://github.com/KNIT-NZ/authority-aware-ai/blob/v0.6.1/SPECIFICATION.md",
    contributionUrl: "https://github.com/KNIT-NZ/authority-aware-ai/blob/v0.6.1/CONTRIBUTING.md",
    licence: { label: "Specification: CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
    project: { title: "Authority-Aware AI", href: "/authority-aware-ai" },
  },
];

export function publicationDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-NZ", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export function publicationDoiUrl(publication: Publication): string {
  return `https://doi.org/${publication.doi}`;
}

export function publicationHref(publication: Publication): string {
  return `/publications/${publication.slug}`;
}

export function publicationsForProject(href: string): Publication[] {
  return publications.filter((publication) => publication.project?.href === href);
}

export function publicationTitle(publication: Publication): string {
  return `${publication.identifier} · ${publication.title}`;
}

export function publicationCitation(publication: Publication): string {
  const authors = publication.authors.map((author) => author.name).join("; ");
  if (publication.kind === "research-paper") {
    return `${authors} (${publication.datePublished.slice(0, 4)}). ${publication.title}. ${publication.identifier}, v${publication.version}. ${publication.institution ?? "KNIT"}. ${publicationDoiUrl(publication)}`;
  }
  return `${authors} (${publication.datePublished.slice(0, 4)}). ${publicationTitle(publication)} (Version ${publication.version}). KNIT. ${publicationDoiUrl(publication)}`;
}
