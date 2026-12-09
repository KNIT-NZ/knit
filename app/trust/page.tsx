import Link from "next/link";
import TopBar from "@/components/TopBar";
import InstitutionalNav from "@/components/InstitutionalNav";
import { CONTACT_EMAIL, FOUNDER_ID, TRUST_LEGAL_NAME, TRUST_INCORPORATION_NUMBER, TRUST_NZBN, TRUST_REGISTER_URL, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Our Trust", "KNIT’s incorporation, charitable registration status, founder, governance, independence and funding in Aotearoa New Zealand.", "/trust");

export default function TrustPage() {
  return (
    <>
      <TopBar topLabel="KNIT" bottomLabel="Our Trust" rightSlot={<InstitutionalNav active="trust" />} />
      <main className="standardPage">
        <div className="standardPageInner">
          <div className="sectionLabel">Our Trust</div>
          <h1>Independent research and infrastructure for democratic life.</h1>
          <p className="standardLead">KNIT exists to improve public understanding of democratic institutions and develop the knowledge, methods and technologies through which people can participate more meaningfully in them.</p>
          <div className="projectPageList">
            <section className="projectPageCardShell"><div className="projectPageCard institutionalProjectCopy">
              <h2>Legal status</h2>
              <p>{TRUST_LEGAL_NAME} was incorporated in New Zealand on 9 December 2026 under the Charitable Trusts Act 1957.</p>
              <p>Incorporation number: {TRUST_INCORPORATION_NUMBER}<br />NZBN: {TRUST_NZBN}</p>
              <p>The Trust’s application for registration under the Charities Act 2005 has been submitted and is awaiting determination. KNIT is not yet a registered charity.</p>
              <div className="publicationLinks"><a className="projectRepoMetaLink" href={TRUST_REGISTER_URL}>Companies Office record</a></div>
            </div></section>
            <section className="projectPageCardShell"><div className="projectPageCard institutionalProjectCopy">
              <h2>Founder</h2>
              <p><strong>Brendan McBryde</strong></p>
              <p>Brendan is a former newspaper journalist and parliamentary practitioner who managed the Government Whips’ Office during both Ardern-led governments. His professional background includes economic and regulatory analysis at the New Zealand Treasury, independent software development and work in frontier artificial intelligence.</p>
              <p>He founded KNIT to investigate and develop new forms of public infrastructure for democratic governance. His work brings together institutional practice, technological development and research.</p>
              <div className="publicationLinks"><a className="projectRepoMetaLink" href={FOUNDER_ID}>ORCID</a><Link className="projectRepoMetaLink" href="/publications">Publications</Link></div>
            </div></section>
            <section className="projectPageCardShell"><div className="projectPageCard institutionalProjectCopy">
              <h2>Governance</h2>
              <p>KNIT is in its establishment phase, with Brendan McBryde as its sole founding trustee, as expressly permitted by its Trust Deed.</p>
              <p>The Trust Deed requires reasonable, documented steps to establish a board of at least three trustees, including at least two independent trustees and an independent majority, before the end of the Establishment Period, which ends no later than the first anniversary of execution and delivery of the deed. The Established Board must appoint an independent chairperson. These arrangements distinguish the founding work from the institution’s long-term stewardship.</p>
            </div></section>
            <section className="projectPageCardShell"><div className="projectPageCard institutionalProjectCopy">
              <h2>Independence</h2>
              <p>KNIT is non-partisan. It does not support political parties or candidates, and its work is not directed towards securing predetermined legislative or electoral outcomes.</p>
              <p>KNIT may receive funding from public institutions, philanthropic organisations, research funders and other sources whose terms are compatible with its purposes and independence.</p>
              <p>No funder may determine KNIT’s research findings, interpretation of institutional authorities, editorial judgements, system outputs or publication decisions. KNIT will not accept funding conditional on partisan or predetermined research, policy or legislative outcomes.</p>
            </div></section>
            <section className="projectPageCardShell"><div className="projectPageCard institutionalProjectCopy">
              <h2>Funding</h2>
              <p>KNIT’s work is currently founder-supported. It has received no external funding.</p>
              <p>Material funding relationships will be publicly disclosed, together with any restrictions relevant to the work they support.</p>
            </div></section>
            <section className="projectPageCardShell"><div className="projectPageCard institutionalProjectCopy">
              <h2>Contact and corrections</h2>
              <p>For institutional enquiries or corrections to this website, contact <a className="projectRepoMetaLink" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. For research or software issues, use the relevant public repository or contact KNIT privately if the matter is sensitive. Please do not post personal or confidential information in public issues.</p>
            </div></section>
          </div>
        </div>
      </main>
    </>
  );
}
