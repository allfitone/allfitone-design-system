import type { Metadata } from "next";
import { Suspense } from "react";

import {
  ComponentIndex,
  LegacyCatalogHashRedirect,
} from "@/components/component-explorer-tools";
import { MovementSequence } from "@/components/movement-sequence";
import { Page, PageHeader, PageSection } from "@/components/site-page";

export const metadata: Metadata = {
  title: "Components | Allfit One Design System",
  description: "Accessible React components for the Allfit One web ecosystem.",
};

export default function ComponentsPage() {
  return (
    <Page className="component-guide">
      <LegacyCatalogHashRedirect />
      <PageHeader
        title="Components"
        description="Inspect behavior, keyboard states, responsive pressure, and the exact public import before a component enters the product."
      />

      <Suspense fallback={<div className="component-index" aria-hidden="true" />}>
        <ComponentIndex />
      </Suspense>

      <PageSection
        id="interaction-contract"
        title="Interaction contract"
        description="Every component exposes its state, preserves keyboard intent, and names the outcome before it enters product composition."
      >
        <MovementSequence />
      </PageSection>
    </Page>
  );
}
