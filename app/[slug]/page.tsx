// app/[slug]/page.tsx
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { pageMetadata } from "@/lib/site";
import { notFound } from "next/navigation";
import TopBar from "@/components/TopBar";
import TocOverlay from "@/components/TocOverlay";
import {
  getAdjacentSections,
  getProgressParts,
  getSectionBySlug,
  getSectionSlugs,
} from "@/lib/content";

export function generateStaticParams() {
  return getSectionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const section = getSectionBySlug(slug);

  if (!section) {
    return {
      title: "Not found",
    };
  }

  const descriptions: Record<string, string> = {
    "a-new-container": "Why democratic reform should reshape the underlying systems through which laws and institutional rules can be understood and changed.",
    "the-steady-amplification-of-systems": "How institutional design and digital public input can reshape democratic processes over time.",
    "the-civic-stack": "KNIT’s vision for open digital infrastructure for democratic participation and public administration.",
    "open-order": "Open Order, KNIT’s public prototype for exploring New Zealand parliamentary procedure.",
    "civic-brain": "KNIT’s planned infrastructure for exploring interconnected laws, regulations and policy dependencies.",
    "liquid-policy-shop": "A proposed collaborative environment for drafting and scrutinising laws and policies, with attributable contributions.",
    "modern-standing-orders": "Proposed future reforms to parliamentary procedure to enable digital participation and evidence-based lawmaking.",
  };
  return pageMetadata(section.title, descriptions[slug] ?? `KNIT’s democratic infrastructure roadmap: ${section.title}.`, `/${slug}`);
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const section = getSectionBySlug(slug);

  if (!section) notFound();

  const { next } = getAdjacentSections(slug);
  const progressParts = getProgressParts();
  const MDXContent = (await import(`@/content/sections/${slug}.mdx`)).default;

  return (
    <>
      <TopBar
        topLabel={section.part || undefined}
        bottomLabel={section.title}
        currentSlug={slug}
        progressParts={progressParts}
        rightSlot={<TocOverlay currentSlug={slug} />}
      />

      <div className="readingPage">
        <main className="readingShell">
          <article className="readingArticleCentered">
            <header className="readingHeader">
              <h1>{section.title}</h1>
            </header>

            <div className="proseShell">
              <MDXContent />
            </div>
          </article>
        </main>

        {next ? (
          <section className="nextSectionBar">
            <div className="nextSectionBarInner">
              <div className="nextSectionMeta">
                <div className="nextSectionLabel">Next Section:</div>
                <div className="nextSectionTitle">{next.title}</div>
              </div>

              <a href={`/${next.slug}`} className="nextSectionButton">
                <span>Next</span>
                <ChevronRight size={16} />
              </a>
            </div>
          </section>
        ) : null}
      </div>
    </>
  );
}
