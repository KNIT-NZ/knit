import { manifest } from "@/content/manifest";
import { publications, publicationHref } from "@/content/publications";

export function publicPaths(): string[] {
  return [...new Set([
    "/", "/projects", "/publications", "/authority-aware-ai", "/trust",
    ...manifest.map((section) => `/${section.slug}`),
    ...publications.map(publicationHref),
  ])];
}
