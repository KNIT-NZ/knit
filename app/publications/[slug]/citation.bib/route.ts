import { publications, publicationTitle, publicationDoiUrl } from "@/content/publications";

// Citation metadata, not a copy of the publication. Escape BibTeX/TeX delimiters.
function bib(value: string): string {
  return value.replace(/[\\{}%&#_$^~]/g, (c) => {
    if (c === "\\") return "\\textbackslash{}";
    if (c === "^") return "\\textasciicircum{}";
    if (c === "~") return "\\textasciitilde{}";
    return "\\" + c;
  });
}

export function generateStaticParams() { return publications.map(({ slug }) => ({ slug })); }
export const dynamic = "force-static";
export const dynamicParams = false;

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }): Promise<Response> {
  const { slug } = await params;
  const publication = publications.find((item) => item.slug === slug);
  if (!publication) return new Response("Not found", { status: 404 });
  const body = [
    `@techreport{knit-${publication.slug},`,
    `  author = {${publication.authors.map((author) => bib(author.name)).join(" and ")}},`,
    `  title = {${bib(publication.kind === "research-paper" ? publication.title : publicationTitle(publication))}},`,
    `  institution = {${bib(publication.institution ?? "KNIT")}},`,
    `  year = {${publication.datePublished.slice(0, 4)}},`,
    `  number = {${bib(publication.identifier)}},`,
    `  note = {Version ${bib(publication.version)}; ${bib(publication.status)}},`,
    `  doi = {${bib(publication.doi)}},`,
    `  url = {${bib(publicationDoiUrl(publication))}}`,
    `}`, "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "application/x-bibtex; charset=utf-8", "Content-Disposition": `attachment; filename="${publication.slug}.bib"` } });
}
