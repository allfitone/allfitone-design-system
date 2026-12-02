import type { Metadata } from "next";
import Link from "next/link";

import { LegacyFoundationRedirect } from "@/components/legacy-foundation-redirect";
import { Page, PageHeader } from "@/components/site-page";
import { foundationHref, foundationPages } from "@/lib/site-navigation";

export const metadata: Metadata = {
  title: "Foundations | Allfit One Design System",
  description: "Visual reference for the Allfit One cross-platform design tokens.",
};

/** Kept only so links to the retired single-page guide still land somewhere. */
export default function LegacyFoundationPage() {
  return (
    <Page>
      <LegacyFoundationRedirect />
      <PageHeader title="Foundations" description="Each foundation has its own page." />
      <ul className="page-links">
        {foundationPages.map((page) => (
          <li key={page.slug}>
            <Link href={foundationHref(page.slug)}>{page.label}</Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
