import Link from "next/link";

import { FoundationIcon } from "@allfitone/react/icons";

import { ProductSample } from "@/components/product-sample";
import { Page } from "@/components/site-page";
import { componentCatalogItems, componentCategories } from "@/lib/component-catalog";
import { foundationHref } from "@/lib/site-navigation";

export default function HomePage() {
  return (
    <Page className="home">
      <header className="home-header">
        <h1>Allfit One Design System</h1>
        <p>One visual language for Allfit Space, Studio and Backoffice.</p>
      </header>

      <nav className="home-doors" aria-label="Sections of the guide">
        <Link className="home-door" href={foundationHref("brand")}>
          <span>
            <strong>Foundations</strong>
            <span>Brand, color, type, icons, spacing</span>
          </span>
          <FoundationIcon name="forward" decorative />
        </Link>
        <Link className="home-door" href="/components">
          <span>
            <strong>Components</strong>
            <span>
              {componentCatalogItems.length} components in {componentCategories.length} categories
            </span>
          </span>
          <FoundationIcon name="forward" decorative />
        </Link>
      </nav>

      <section className="home-samples" aria-labelledby="home-samples-title">
        <h2 className="sr-only" id="home-samples-title">The same components in both themes</h2>
        <ProductSample theme="dark" />
        <ProductSample theme="light" />
      </section>
    </Page>
  );
}
