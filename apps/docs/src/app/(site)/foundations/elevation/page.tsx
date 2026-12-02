import type { CSSProperties } from "react";
import type { Metadata } from "next";

import { semanticShadow, shadow } from "@allfitone/react/tokens";

import { Page, PageHeader, PageSection } from "@/components/site-page";
import { TokenCell, TokenRow, TokenTable, TokenVariable } from "@/components/token-table";
import { getFoundationPage } from "@/lib/site-navigation";
import { cssVariable, shadowValue, tokenLabel } from "@/lib/token-reference";

const page = getFoundationPage("elevation");

export const metadata: Metadata = {
  title: `${page.label} | Allfit One Design System`,
  description: page.description,
};

const sections = [
  { id: "roles", label: "Roles" },
  { id: "primitives", label: "Primitives" },
] as const;

export default function ElevationPage() {
  return (
    <Page>
      <PageHeader title={page.label} description={page.description} sections={sections} />

      <PageSection id="roles" title="Roles">
        <ul className="shadow-grid">
          {Object.keys(semanticShadow).map((name) => (
            <li
              key={name}
              style={{ "--shadow-sample": `var(${cssVariable("shadow", name)})` } as CSSProperties}
            >
              {tokenLabel(name)}
            </li>
          ))}
        </ul>
        <TokenTable label="Semantic shadows" columns={["Role", "CSS variable", "Value"]}>
          {Object.entries(semanticShadow).map(([name, layers]) => (
            <TokenRow key={name}>
              <TokenCell>{tokenLabel(name)}</TokenCell>
              <TokenCell><TokenVariable name={cssVariable("shadow", name)} /></TokenCell>
              <TokenCell className="token-table__wrap">{shadowValue(layers)}</TokenCell>
            </TokenRow>
          ))}
        </TokenTable>
      </PageSection>

      <PageSection id="primitives" title="Primitives">
        <TokenTable label="Shadow primitives" columns={["Step", "CSS variable", "Value"]}>
          {Object.entries(shadow).map(([name, layers]) => (
            <TokenRow key={name}>
              <TokenCell>{name}</TokenCell>
              <TokenCell><TokenVariable name={cssVariable("shadow", name)} /></TokenCell>
              <TokenCell className="token-table__wrap">{shadowValue(layers)}</TokenCell>
            </TokenRow>
          ))}
        </TokenTable>
      </PageSection>
    </Page>
  );
}
