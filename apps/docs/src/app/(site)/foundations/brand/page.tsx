import type { ReactNode } from "react";
import type { Metadata } from "next";

import {
  BrandLockup,
  BrandLogo,
  BrandWordmark,
  ProductLockup,
  ProductWordmark,
  type BrandProduct,
} from "@allfitone/react/brand";

import { Page, PageHeader, PageSection } from "@/components/site-page";
import { TokenCell, TokenRow, TokenTable } from "@/components/token-table";
import { getFoundationPage } from "@/lib/site-navigation";

const page = getFoundationPage("brand");

export const metadata: Metadata = {
  title: `${page.label} | Allfit One Design System`,
  description: page.description,
};

const sections = [
  { id: "allfit-one", label: "Allfit One" },
  { id: "products", label: "Products" },
  { id: "usage", label: "Usage" },
] as const;

const productBrands: ReadonlyArray<{
  product: BrandProduct;
  name: string;
  description: string;
  useFor: string;
}> = [
  {
    product: "space",
    name: "Allfit Space",
    description: "The personal space for Fitness ID, training activity, and progress across connected relationships.",
    useFor: "Allfit Space app entry and personal fitness surfaces",
  },
  {
    product: "studio",
    name: "Allfit Studio",
    description: "The professional workspace for planning, coaching, and following real training execution.",
    useFor: "Allfit Studio shell and professional workspace entry",
  },
  {
    product: "backoffice",
    name: "Allfit Backoffice",
    description: "The restricted workspace for governed, auditable platform operations.",
    useFor: "Restricted internal platform operations",
  },
];

const usageRules = [
  ["Keep proportions", "Never stretch, skew, or redraw."],
  ["Match the surface", "Use the on-light or on-dark export."],
  ["Preserve emphasis", "Keep ONE and product descriptors in Allfit One cyan."],
  ["Name accessibly", "Expose the matching product name."],
] as const;

/** The brand ships one export per surface; the stage shows the asset on its own. */
function Surface({
  tone,
  asset,
  children,
}: {
  tone: "dark" | "light";
  /** Named when one row mixes assets, so the caption says which one it is. */
  asset?: string;
  children: ReactNode;
}) {
  return (
    <figure className="brand-surface">
      <div className="brand-surface__stage" data-surface={tone}>{children}</div>
      <figcaption>{asset ? `${asset} on ${tone}` : `On ${tone}`}</figcaption>
    </figure>
  );
}

function AssetSpecs({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  return (
    <dl className="brand-specs">
      {items.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function BrandPage() {
  return (
    <Page>
      <PageHeader title={page.label} description={page.description} sections={sections} />

      <PageSection
        id="allfit-one"
        title="Allfit One"
        description="The ecosystem identity. Use these assets whenever the parent brand must be recognized."
      >
        <div className="brand-asset-grid">
          <article className="brand-asset" data-asset="logo">
            <div className="brand-asset__preview">
              <Surface tone="dark">
                <BrandLogo variant="cyan" title="Allfit One" />
              </Surface>
              <figure className="brand-surface">
                <div className="brand-surface__stage brand-surface__stage--scale" aria-label="Recommended logo sizes">
                  {[64, 48, 32].map((size) => (
                    <span key={size}>
                      <BrandLogo variant="cyan" aria-hidden="true" style={{ height: `${size}px` }} />
                      <small>{size}</small>
                    </span>
                  ))}
                </div>
                <figcaption>Sizes in px</figcaption>
              </figure>
            </div>
            <h3>Logo</h3>
            <AssetSpecs
              items={[
                ["Use for", "Compact and vertical placements"],
                ["Minimum", "32 px high"],
                ["Standard", "32 / 48 / 64 px high"],
                ["Ratio", "405 : 1149"],
              ]}
            />
          </article>

          <article className="brand-asset" data-asset="wordmark">
            <div className="brand-asset__preview">
              <Surface tone="dark"><BrandWordmark surface="dark" title="Allfit One" /></Surface>
              <Surface tone="light"><BrandWordmark surface="light" title="Allfit One" /></Surface>
            </div>
            <h3>Wordmark</h3>
            <AssetSpecs
              items={[
                ["Use for", "When the symbol is already nearby"],
                ["Minimum", "20 px high"],
                ["Standard", "20 / 24 / 32 px high"],
                ["Ratio", "4047 : 756"],
              ]}
            />
          </article>

          <article className="brand-asset" data-asset="lockup">
            <div className="brand-asset__preview">
              <Surface tone="dark"><BrandLockup surface="dark" title="Allfit One" /></Surface>
              <Surface tone="light"><BrandLockup surface="light" title="Allfit One" /></Surface>
            </div>
            <h3>Logo + wordmark</h3>
            <AssetSpecs
              items={[
                ["Use for", "Primary brand identification"],
                ["Minimum", "32 px high"],
                ["Standard", "32 / 40 / 48 px high"],
                ["Ratio", "1438 : 480"],
              ]}
            />
          </article>
        </div>
      </PageSection>

      <PageSection
        id="products"
        title="Products"
        description="Space, Studio, and Backoffice temporarily reuse the exact Allfit One logo; only their wordmarks change."
      >
        <TokenTable label="Product asset sizes" columns={["Asset", "Minimum", "Standard"]}>
          <TokenRow>
            <TokenCell>Wordmark</TokenCell>
            <TokenCell>20 px high</TokenCell>
            <TokenCell>20 / 24 / 32 px high</TokenCell>
          </TokenRow>
          <TokenRow>
            <TokenCell>Logo + wordmark</TokenCell>
            <TokenCell>32 px high</TokenCell>
            <TokenCell>32 / 40 / 48 px high</TokenCell>
          </TokenRow>
        </TokenTable>

        <div className="brand-product-list">
          {productBrands.map(({ product, name, description, useFor }) => (
            <article className="brand-product" key={product} aria-labelledby={`allfit-${product}-assets`}>
              <header>
                <h3 id={`allfit-${product}-assets`}>{name}</h3>
                <p>{description}</p>
                <p className="brand-product__use">Use for: {useFor}.</p>
              </header>
              <div className="brand-product__assets">
                <Surface tone="dark" asset="Wordmark">
                  <ProductWordmark className="product-brand-wordmark" product={product} surface="dark" title={name} />
                </Surface>
                <Surface tone="light" asset="Wordmark">
                  <ProductWordmark className="product-brand-wordmark" product={product} surface="light" title={name} />
                </Surface>
                <Surface tone="dark" asset="Logo + wordmark">
                  <ProductLockup className="product-brand-lockup" product={product} surface="dark" title={name} />
                </Surface>
                <Surface tone="light" asset="Logo + wordmark">
                  <ProductLockup className="product-brand-lockup" product={product} surface="light" title={name} />
                </Surface>
              </div>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection id="usage" title="Usage">
        <dl className="brand-rules">
          {usageRules.map(([rule, detail]) => (
            <div key={rule}>
              <dt>{rule}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
        <p className="page-note">
          Source of truth: <code>@allfitone/brand</code>.
        </p>
      </PageSection>
    </Page>
  );
}
