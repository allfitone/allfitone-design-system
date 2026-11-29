import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@allfitone/react/components/button";

import { Page, PageHeader } from "@/components/site-page";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Page not found | Allfit One Design System",
};

export default function NotFound() {
  return (
    <SiteShell>
      <Page>
        <PageHeader
          title="Page not found"
          description="This address does not match any page of the guide."
        />
        <div className="page-actions">
          <Link className={buttonVariants()} href="/">Go to the overview</Link>
          <Link className={buttonVariants({ variant: "outline" })} href="/components">Browse components</Link>
        </div>
      </Page>
    </SiteShell>
  );
}
