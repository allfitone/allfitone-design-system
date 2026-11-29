import { componentCategories } from "@/lib/component-catalog";

export type SiteLink = {
  href: string;
  label: string;
};

export type SiteNavigationGroup = {
  /** Groups without a label hold the pages that sit above every section. */
  label: string | null;
  links: readonly SiteLink[];
};

/**
 * One page per foundation topic. The order here is the order of the sidebar,
 * of the previous / next links and of the legacy `/ui-foundation` redirect.
 */
export const foundationPages = [
  {
    slug: "brand",
    label: "Brand",
    description: "Identity assets organized by product, with the correct variant, size, and role for each placement.",
  },
  {
    slug: "color",
    label: "Color",
    description: "Brand primitives stay exact. Semantic color carries meaning across themes.",
  },
  {
    slug: "typography",
    label: "Typography",
    description: "Barlow Condensed creates athletic character. Manrope carries interface clarity.",
  },
  {
    slug: "iconography",
    label: "Iconography",
    description: "One semantic vocabulary across products. Lucide provides geometry; Allfit One defines meaning, scale, and stroke.",
  },
  {
    slug: "spacing",
    label: "Spacing & radius",
    description: "A 4 px rhythm sets every distance. Curvature communicates function and hierarchy; it is never default decoration.",
  },
  {
    slug: "elevation",
    label: "Elevation",
    description: "Elevation stays quiet. Cyan glow is reserved for one signature moment.",
  },
  {
    slug: "motion",
    label: "Motion",
    description: "Motion explains response and continuity.",
  },
] as const;

export type FoundationSlug = (typeof foundationPages)[number]["slug"];

export function foundationHref(slug: FoundationSlug) {
  return `/foundations/${slug}`;
}

export function getFoundationPage(slug: FoundationSlug) {
  return foundationPages.find((page) => page.slug === slug)!;
}

export const siteNavigation: readonly SiteNavigationGroup[] = [
  {
    label: null,
    links: [{ href: "/", label: "Overview" }],
  },
  {
    label: "Foundations",
    links: foundationPages.map((page) => ({
      href: foundationHref(page.slug),
      label: page.label,
    })),
  },
  {
    label: "Components",
    // Derived from the catalog so the sidebar can never drift from the
    // categories or their order.
    links: [
      { href: "/components", label: "All components" },
      ...componentCategories.map((category) => ({
        href: `/components/${category.slug}`,
        label: category.label,
      })),
    ],
  },
];

const sitePages = siteNavigation.flatMap((group) => group.links);

/** Static export may serve a route with or without its trailing slash. */
export function normalizePath(pathname: string | null) {
  if (!pathname) return "/";
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

export function getAdjacentPages(pathname: string) {
  const index = sitePages.findIndex((page) => page.href === pathname);
  if (index < 0) return { previous: undefined, next: undefined };

  return {
    previous: index > 0 ? sitePages[index - 1] : undefined,
    next: sitePages[index + 1],
  };
}

/**
 * Anchors of the retired single-page foundation guide, mapped to the page that
 * now holds each section, so links published before the split keep working.
 */
export const legacyFoundationAnchors: Readonly<Record<string, string>> = {
  "brand-assets": foundationHref("brand"),
  color: foundationHref("color"),
  type: foundationHref("typography"),
  icons: foundationHref("iconography"),
  space: foundationHref("spacing"),
  radius: `${foundationHref("spacing")}#radius`,
  shadow: foundationHref("elevation"),
  motion: foundationHref("motion"),
};
