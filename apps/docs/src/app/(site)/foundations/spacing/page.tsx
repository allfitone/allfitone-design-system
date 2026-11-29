import type { Metadata } from "next";

import { radius, semanticRadius, semanticSpacing, spacing } from "@allfitone/react/tokens";

import { Page, PageHeader, PageSection } from "@/components/site-page";
import { TokenCell, TokenRow, TokenTable, TokenVariable } from "@/components/token-table";
import { getFoundationPage } from "@/lib/site-navigation";
import { cssVariable, tokenLabel } from "@/lib/token-reference";

const page = getFoundationPage("spacing");

export const metadata: Metadata = {
  title: `${page.label} | Allfit One Design System`,
  description: page.description,
};

const sections = [
  { id: "spacing", label: "Spacing" },
  { id: "radius", label: "Radius" },
] as const;

// Numeric keys come back from `Object.entries` in ascending integer order with
// the fractional step last, so the scale is sorted by value instead.
const spacingScale = Object.entries(spacing).sort(([, a], [, b]) => a - b);

export default function SpacingPage() {
  return (
    <Page>
      <PageHeader title={page.label} description={page.description} sections={sections} />

      <PageSection
        id="spacing"
        title="Spacing"
        description="A 4 px rhythm with one 2 px optical half-step, 44 px Web/iOS targets, and 48 dp Android targets."
      >
        <div className="token-pair">
          <TokenTable label="Spacing scale" columns={["Step", "CSS variable", "Value", "Size"]}>
            {spacingScale.map(([name, value]) => (
              <TokenRow key={name}>
                <TokenCell>{name}</TokenCell>
                <TokenCell><TokenVariable name={cssVariable("space", name)} /></TokenCell>
                <TokenCell>{value} px</TokenCell>
                <TokenCell>
                  <span className="space-bar" style={{ width: `${value}px` }} aria-hidden="true" />
                </TokenCell>
              </TokenRow>
            ))}
          </TokenTable>
          <TokenTable label="Semantic spacing" columns={["Role", "CSS variable", "Value"]}>
            {Object.entries(semanticSpacing).map(([name, value]) => (
              <TokenRow key={name}>
                <TokenCell>{tokenLabel(name)}</TokenCell>
                <TokenCell><TokenVariable name={cssVariable("space", name)} /></TokenCell>
                <TokenCell>{value} px</TokenCell>
              </TokenRow>
            ))}
          </TokenTable>
        </div>
      </PageSection>

      <PageSection
        id="radius"
        title="Radius"
        description="Curvature communicates function and hierarchy; it is never default decoration."
      >
        <div className="token-pair">
          <TokenTable label="Radius scale" columns={["Step", "CSS variable", "Value", "Shape"]}>
            {Object.entries(radius).map(([name, value]) => (
              <TokenRow key={name}>
                <TokenCell>{name}</TokenCell>
                <TokenCell><TokenVariable name={cssVariable("radius", name)} /></TokenCell>
                <TokenCell>{value} px</TokenCell>
                <TokenCell>
                  <span className="radius-shape" style={{ borderRadius: `${value}px` }} aria-hidden="true" />
                </TokenCell>
              </TokenRow>
            ))}
          </TokenTable>
          <TokenTable label="Semantic radius" columns={["Role", "CSS variable", "Value"]}>
            {Object.entries(semanticRadius).map(([name, value]) => (
              <TokenRow key={name}>
                <TokenCell>{tokenLabel(name)}</TokenCell>
                <TokenCell><TokenVariable name={cssVariable("radius", name)} /></TokenCell>
                <TokenCell>{value} px</TokenCell>
              </TokenRow>
            ))}
          </TokenTable>
        </div>
      </PageSection>
    </Page>
  );
}
