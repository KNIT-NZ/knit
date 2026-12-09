import Link from "next/link";
import { notFound } from "next/navigation";
import TopBar from "@/components/TopBar";
import InstitutionalNav from "@/components/InstitutionalNav";
import CopyCitation from "@/components/CopyCitation";
import { publications, publicationTitle, publicationDate, publicationDoiUrl, publicationHref, publicationCitation } from "@/content/publications";
import { pageMetadata, jsonLd } from "@/lib/site";
import { publicationStructuredData } from "@/lib/publication-metadata";

export function generateStaticParams() { return publications.map(({ slug }) => ({ slug })); }
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const publication = publications.find((item) => item.slug === slug);
  if (!publication) notFound();
  return pageMetadata(publicationTitle(publication), publication.summary, publicationHref(publication));
}

export default async function PublicationPage({ params }: Props) {
  const { slug } = await params;
  const publication = publications.find((item) => item.slug === slug);
  if (!publication) notFound();
  const citation = publicationCitation(publication);
  const doi = publicationDoiUrl(publication);
  return (
    <>
      <TopBar topLabel="KNIT" bottomLabel="Publications" rightSlot={<InstitutionalNav />} />
      <main className="standardPage">
        <div className="standardPageInner">
          <div className="sectionLabel"><Link href="/publications">Publications</Link> · {publication.series} · {publication.identifier}</div>
          <h1>{publication.title}</h1>
          <div className="publicationByline">{publication.authors.map((author, index) => <span key={`${author.name}-${index}`}>{index > 0 ? "; " : ""}{author.orcid ? <a className="projectRepoMetaLink" href={`https://orcid.org/${author.orcid}`}>{author.name}</a> : author.name} · {author.affiliation}</span>)}</div>
          <div className="publicationMeta"><time dateTime={publication.datePublished}>{publicationDate(publication.datePublished)}</time> · Version {publication.version} · {publication.status}</div>
          <p className="standardLead">{publication.summary}</p>
          <section className="projectPageCardShell"><div className="projectPageCard institutionalProjectCopy">
            <h2>Publication details</h2>
            {publication.reviewStatus && <p>{publication.reviewStatus}</p>}
            <p>DOI: <a className="projectRepoMetaLink publicationIdentifier" href={doi}>{publication.doi}</a></p>
            {publication.licence && <p>Licence: <a className="projectRepoMetaLink" href={publication.licence.url}>{publication.licence.label}</a></p>}
            <div className="publicationLinks">
              {publication.kind === "research-paper" ? (
                <a className="projectRepoMetaLink" href={publication.versionedTextUrl}>Read paper on Zenodo</a>
              ) : (
                <>
                  <a className="projectRepoMetaLink" href={publication.versionedTextUrl}>Read on GitHub</a>
                  {publication.repositoryUrl && <a className="projectRepoMetaLink" href={publication.repositoryUrl}>Repository and discussion</a>}
                  {publication.contributionUrl && <a className="projectRepoMetaLink" href={publication.contributionUrl}>How to contribute</a>}
                  <a className="projectRepoMetaLink" href={doi}>Archived publication</a>
                </>
              )}
            </div>
            <h2>Suggested citation</h2>
            <p className="publicationIdentifier">{citation}</p>
            <CopyCitation citation={citation} />
            <p><a className="projectRepoMetaLink" href={`${publicationHref(publication)}/citation.bib`} download>Download BibTeX citation</a></p>
            {publication.project && <p>Related project: <Link href={publication.project.href} className="projectRepoMetaLink">{publication.project.title}</Link></p>}
          </div></section>
        </div>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", ...publicationStructuredData(publication) }) }} />
    </>
  );
}
