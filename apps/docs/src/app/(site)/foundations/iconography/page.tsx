import type { Metadata } from "next";

import { FoundationIcon, iconSize, iconStrokeWidth, type IconSize } from "@allfitone/react/icons";

import { IconGallery } from "@/components/icon-gallery";
import { Page, PageHeader, PageSection } from "@/components/site-page";
import { TokenCell, TokenRow, TokenTable } from "@/components/token-table";
import { getFoundationPage } from "@/lib/site-navigation";

const page = getFoundationPage("iconography");

export const metadata: Metadata = {
  title: `${page.label} | Allfit One Design System`,
  description: page.description,
};

const sections = [
  { id: "catalog", label: "Catalog" },
  { id: "size-and-stroke", label: "Size and stroke" },
] as const;

export default function IconographyPage() {
  return (
    <Page>
      <PageHeader title={page.label} description={page.description} sections={sections} />

      <PageSection
        id="catalog"
        title="Catalog"
        description="Semantic names remain stable even if source geometry evolves. Select a name to copy it."
      >
        <IconGallery />
      </PageSection>

      <PageSection
        id="size-and-stroke"
        title="Size and stroke"
        description="Default: 20 px / 1.75 stroke."
      >
        <div className="token-pair">
          <TokenTable label="Icon sizes" columns={["Size", "Value", "Sample"]}>
            {(Object.entries(iconSize) as Array<[IconSize, number]>).map(([name, value]) => (
              <TokenRow key={name}>
                <TokenCell>{name}</TokenCell>
                <TokenCell>{value} px</TokenCell>
                <TokenCell><FoundationIcon name="training" size={name} decorative /></TokenCell>
              </TokenRow>
            ))}
          </TokenTable>
          <TokenTable label="Icon stroke widths" columns={["Stroke", "Value"]}>
            {Object.entries(iconStrokeWidth).map(([name, value]) => (
              <TokenRow key={name}>
                <TokenCell>{name}</TokenCell>
                <TokenCell>{value}</TokenCell>
              </TokenRow>
            ))}
          </TokenTable>
        </div>
      </PageSection>
    </Page>
  );
}
