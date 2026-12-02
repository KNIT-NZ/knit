// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import InstitutionalFooter from "@/components/InstitutionalFooter";
import { SITE_URL, SITE_DESCRIPTION, organisation, founder, jsonLd } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  description: SITE_DESCRIPTION,
  title: {
    default: "knit · Towards a digital-first New Zealand Government",
    template: "knit · %s",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-NZ">
      <body>
        {children}
        <InstitutionalFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@graph": [organisation, founder] }) }} />
      </body>
    </html>
  );
}