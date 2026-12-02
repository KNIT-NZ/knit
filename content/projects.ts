export type ProjectLink = {
  title: string;
  href: string;
  external?: boolean;
  enabled: boolean;
  description?: string;
  repo?: {
    owner: string;
    name: string;
  };
  previewImage?: string;
  summaryHint?: string;
  status: string;
};

export const projectLinks: ProjectLink[] = [
  {
    title: "Open Order",
    href: "https://openorder.knit.nz",
    enabled: true,
    external: true,
    description: "An open-source procedural search and reasoning tool for the New Zealand House of Representatives.",
    status: "Live proof of concept",
    repo: {
      owner: "KNIT-NZ",
      name: "open-order",
    },
    previewImage: "/project-previews/open-order.png",
    summaryHint: "Public prototype since April 2026",
  },
  {
    title: "Authority-Aware AI",
    href: "/authority-aware-ai",
    enabled: true,
    external: false,
    description: "Open specifications and verification infrastructure for AI systems reasoning over institutional authority.",
    status: "Specification published · Conformance Suite planned",
    repo: {
      owner: "KNIT-NZ",
      name: "authority-aware-ai",
    },
    summaryHint: "Specification published",
  },
  {
    title: "Civic Brain",
    href: "https://tbd.knit.nz",
    enabled: false,
    external: true,
    description: "Integrated policy mapping infrastructure.",
    status: "Planned",
  },
  {
    title: "Liquid Policy Shop",
    href: "https://tbd.knit.nz",
    enabled: false,
    external: true,
    description:
      "Public infrastructure for the collaborative development, refinement and critique of laws and policies, with attributable contributions and a verifiable record of every revision.",
    status: "Planned",
  },
];