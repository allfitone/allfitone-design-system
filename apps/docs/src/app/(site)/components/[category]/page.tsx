import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ComponentCatalog } from "@/components/component-catalog";
import { ComponentCategoryNavigator } from "@/components/component-explorer-tools";
import { Page } from "@/components/site-page";
import {
  componentCategorySlugs,
  getComponentCategory,
  isComponentCategorySlug,
} from "@/lib/component-catalog";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return componentCategorySlugs.map((category) => ({ category }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  if (!isComponentCategorySlug(category)) return {};

  const metadata = getComponentCategory(category);
  return {
    title: `${metadata.label} components | Allfit One Design System`,
    description: metadata.description,
  };
}

export default async function ComponentCategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  if (!isComponentCategorySlug(category)) notFound();

  const metadata = getComponentCategory(category);

  return (
    <Page className="component-category-guide">
      <ComponentCatalog
        category={metadata.slug}
        navigation={<ComponentCategoryNavigator category={metadata.slug} />}
      />
    </Page>
  );
}
