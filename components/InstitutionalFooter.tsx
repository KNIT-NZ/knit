import Image from "next/image";
import Link from "next/link";
import { Mail, Rss } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";

export default function InstitutionalFooter() {
  return (
    <footer className="institutionalFooter">
      <div className="institutionalFooterInner">
        <div className="institutionalFooterTop">
          <div className="institutionalFooterIdentity">
            <Link href="/" className="institutionalFooterBrand" aria-label="KNIT home">
              <Image src="/logo-horizontal.png" alt="KNIT" width={1623} height={614} unoptimized className="institutionalFooterLogo" />
            </Link>
            <p>Independent civic technology and research<br />from Aotearoa New Zealand.</p>
          </div>
          <nav aria-label="Footer navigation" className="institutionalFooterNav">
            <Link href="/projects">Projects</Link>
            <Link href="/publications">Publications</Link>
            <Link href="/trust">Our Trust</Link>
          </nav>
        </div>
        <div className="institutionalFooterBottom">
          <nav aria-label="KNIT resources" className="institutionalFooterResources">
            <a href="https://github.com/KNIT-NZ"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.3 15 3a13.4 13.4 0 0 0-6 0C6.5 1.3 5.3 1.6 5.3 1.6a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 9 18.1V22" /></svg>GitHub</a>
            <a href="/rss.xml"><Rss size={14} aria-hidden="true" />Research feed</a>
            <a href={`mailto:${CONTACT_EMAIL}`}><Mail size={14} aria-hidden="true" />Contact</a>
          </nav>
          <p className="institutionalFooterRights">
            <span>© KNIT {new Date().getUTCFullYear()}</span>
            <span aria-hidden="true">·</span>
            <a href="https://github.com/KNIT-NZ/knit/blob/main/LICENSE-SCOPE.md">Licensing and rights</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
