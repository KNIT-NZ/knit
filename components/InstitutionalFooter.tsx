import Link from "next/link";
import { CONTACT_EMAIL, SITE_DESCRIPTION } from "@/lib/site";

export default function InstitutionalFooter() {
  return (
    <footer className="institutionalFooter">
      <div className="institutionalFooterInner">
        <div>
          <Link href="/" className="institutionalFooterBrand">KNIT</Link>
          <p>{SITE_DESCRIPTION}</p>
        </div>
        <nav aria-label="Footer navigation" className="institutionalFooterLinks">
          <Link href="/projects">Projects</Link>
          <Link href="/publications">Publications</Link>
          <Link href="/trust">Our Trust</Link>
          <a href="https://github.com/KNIT-NZ">GitHub</a>
          <a href="/rss.xml">Research RSS</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href="https://github.com/KNIT-NZ/knit/blob/main/LICENSE-SCOPE.md">Licensing and rights</a>
        </nav>
      </div>
    </footer>
  );
}
