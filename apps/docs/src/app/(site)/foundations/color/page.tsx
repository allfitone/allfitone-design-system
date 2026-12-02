import type { CSSProperties } from "react";
import type { Metadata } from "next";

import { color, semanticColor } from "@allfitone/react/tokens";

import { Page, PageHeader, PageSection } from "@/components/site-page";
import {
  ColorChip,
  TokenCell,
  TokenRow,
  TokenTable,
  TokenVariable,
} from "@/components/token-table";
import { getFoundationPage } from "@/lib/site-navigation";
import { cssVariable, tokenLabel } from "@/lib/token-reference";

const page = getFoundationPage("color");

export const metadata: Metadata = {
  title: `${page.label} | Allfit One Design System`,
  description: page.description,
};

const sections = [
  { id: "primitives", label: "Primitives" },
  { id: "semantic", label: "Semantic roles" },
] as const;

const primitiveGroups = [
  ["Brand", "brand", color.brand],
  ["Ink", "ink", color.ink],
  ["Neutral", "neutral", color.neutral],
  ["Feedback", "feedback", color.feedback],
] as const;

type SemanticGroups = Record<string, Record<string, string>>;

// Both themes declare the same roles; dark is the default and sets the order.
const semanticRoles = Object.entries(semanticColor.dark as SemanticGroups).flatMap(
  ([group, roles]) =>
    Object.keys(roles).map((role) => ({
      path: `${group}.${role}`,
      variable: cssVariable("color", group, role),
      dark: (semanticColor.dark as SemanticGroups)[group][role],
      light: (semanticColor.light as SemanticGroups)[group][role],
    })),
);

export default function ColorPage() {
  return (
    <Page>
      <PageHeader title={page.label} description={page.description} sections={sections} />

      <PageSection
        id="primitives"
        title="Primitives"
        description="The raw palette. Products reach for a semantic role first and a primitive only when no role describes the intent."
      >
        {primitiveGroups.map(([label, group, values]) => (
          <div className="swatch-group" key={group}>
            <h3 className="page-subheading">{label}</h3>
            <ul className="swatch-grid">
              {Object.entries(values).map(([name, value]) => (
                <li className="swatch" key={name}>
                  <span
                    className="swatch__color"
                    style={{ "--swatch-color": value } as CSSProperties}
                    aria-hidden="true"
                  />
                  <span className="swatch__name">
                    <strong>{tokenLabel(name)}</strong>
                    <span>{value}</span>
                  </span>
                  <TokenVariable name={cssVariable("color", group, name)} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </PageSection>

      <PageSection
        id="semantic"
        title="Semantic roles"
        description="One name per intent. The custom property stays the same in both themes; only its value changes."
      >
        <TokenTable label="Semantic color roles" columns={["Role", "CSS variable", "Dark", "Light"]}>
          {semanticRoles.map((role) => (
            <TokenRow key={role.path}>
              <TokenCell>{role.path}</TokenCell>
              <TokenCell><TokenVariable name={role.variable} /></TokenCell>
              <TokenCell>
                <span className="token-name"><ColorChip color={role.dark} />{role.dark}</span>
              </TokenCell>
              <TokenCell>
                <span className="token-name"><ColorChip color={role.light} />{role.light}</span>
              </TokenCell>
            </TokenRow>
          ))}
        </TokenTable>
      </PageSection>
    </Page>
  );
}
