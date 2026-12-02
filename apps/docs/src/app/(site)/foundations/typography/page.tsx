import type { Metadata } from "next";

import { Text } from "@allfitone/react/components/text";
import { typography, typographyRole } from "@allfitone/react/tokens";

import { Page, PageHeader, PageSection } from "@/components/site-page";
import { TokenCell, TokenRow, TokenTable, TokenVariable } from "@/components/token-table";
import { getFoundationPage } from "@/lib/site-navigation";
import { cssVariable } from "@/lib/token-reference";

const page = getFoundationPage("typography");

export const metadata: Metadata = {
  title: `${page.label} | Allfit One Design System`,
  description: page.description,
};

const sections = [
  { id: "families", label: "Families" },
  { id: "scale", label: "Scale" },
  { id: "weights", label: "Weights" },
  { id: "roles", label: "Roles" },
  { id: "rhythm", label: "Line height and tracking" },
] as const;

type TextRole = keyof typeof typographyRole;

const roles = Object.entries(typographyRole) as Array<
  [TextRole, (typeof typographyRole)[TextRole]]
>;

// `2xs` is chrome-only and below the guide's own 12 px floor for visible text,
// so its sample is drawn at the floor; the Size column keeps the true value.
const sampleSize = (value: number) => Math.max(value, 12);

export default function TypographyPage() {
  return (
    <Page>
      <PageHeader title={page.label} description={page.description} sections={sections} />

      <PageSection id="families" title="Families">
        <div className="type-families">
          <article className="type-family" data-family="display">
            <p className="type-family__sample">Move with intent</p>
            <dl>
              <div><dt>Family</dt><dd>{typography.family.display}</dd></div>
              <div><dt>Use for</dt><dd>Titles, headings and data numerals</dd></div>
              <div><dt>CSS variable</dt><dd><TokenVariable name={cssVariable("font-family", "display")} /></dd></div>
            </dl>
          </article>
          <article className="type-family" data-family="body">
            <p className="type-family__sample">
              Training is complex. The interface should make the next action obvious without removing the depth athletes and professionals need.
            </p>
            <dl>
              <div><dt>Family</dt><dd>{typography.family.body}</dd></div>
              <div><dt>Use for</dt><dd>Body text, labels and controls</dd></div>
              <div><dt>CSS variable</dt><dd><TokenVariable name={cssVariable("font-family", "body")} /></dd></div>
            </dl>
          </article>
        </div>
      </PageSection>

      <PageSection id="scale" title="Scale">
        <TokenTable label="Type scale" columns={["Size", "CSS variable", "Value", "Sample"]}>
          {Object.entries(typography.size).map(([name, value]) => (
            <TokenRow key={name}>
              <TokenCell>{name}</TokenCell>
              <TokenCell><TokenVariable name={cssVariable("font-size", name)} /></TokenCell>
              <TokenCell>{value} px</TokenCell>
              <TokenCell>
                <span className="type-scale__sample" style={{ fontSize: `${sampleSize(value)}px` }}>Ag</span>
              </TokenCell>
            </TokenRow>
          ))}
        </TokenTable>
      </PageSection>

      <PageSection id="weights" title="Weights">
        <TokenTable label="Font weights" columns={["Weight", "CSS variable", "Value", "Sample"]}>
          {Object.entries(typography.weight).map(([name, value]) => (
            <TokenRow key={name}>
              <TokenCell>{name}</TokenCell>
              <TokenCell><TokenVariable name={cssVariable("font-weight", name)} /></TokenCell>
              <TokenCell>{value}</TokenCell>
              <TokenCell>
                <span className="type-weight__sample" style={{ fontWeight: value }}>Aa</span>
              </TokenCell>
            </TokenRow>
          ))}
        </TokenTable>
      </PageSection>

      <PageSection
        id="roles"
        title="Roles"
        description={
          <>
            A role sets family, weight, line height and tracking together. Each one resolves to{" "}
            <code>--afo-typography-&lt;role&gt;-font-family</code>, <code>-font-weight</code>,{" "}
            <code>-line-height</code> and <code>-letter-spacing</code>.
          </>
        }
      >
        <TokenTable label="Typography roles" columns={["Role", "Family", "Weight", "Line height", "Tracking", "Sample"]}>
          {roles.map(([name, role]) => (
            <TokenRow key={name}>
              <TokenCell>{name}</TokenCell>
              <TokenCell>{role.family}</TokenCell>
              <TokenCell>{role.weight}</TokenCell>
              <TokenCell>{role.lineHeight}</TokenCell>
              <TokenCell>{role.letterSpacing}</TokenCell>
              <TokenCell>
                <Text
                  as="span"
                  role={name}
                  size={role.family === "display" ? "2xl" : "sm"}
                  uppercase={role.family === "display" || name === "label" || name === "eyebrow"}
                >
                  Training load
                </Text>
              </TokenCell>
            </TokenRow>
          ))}
        </TokenTable>
      </PageSection>

      <PageSection id="rhythm" title="Line height and tracking">
        <div className="token-pair">
          <TokenTable label="Line heights" columns={["Line height", "CSS variable", "Value"]}>
            {Object.entries(typography.lineHeight).map(([name, value]) => (
              <TokenRow key={name}>
                <TokenCell>{name}</TokenCell>
                <TokenCell><TokenVariable name={cssVariable("line-height", name)} /></TokenCell>
                <TokenCell>{value}</TokenCell>
              </TokenRow>
            ))}
          </TokenTable>
          <TokenTable label="Letter spacing" columns={["Tracking", "CSS variable", "Value"]}>
            {Object.entries(typography.letterSpacing).map(([name, value]) => (
              <TokenRow key={name}>
                <TokenCell>{name}</TokenCell>
                <TokenCell><TokenVariable name={cssVariable("letter-spacing", name)} /></TokenCell>
                <TokenCell>{value} em</TokenCell>
              </TokenRow>
            ))}
          </TokenTable>
        </div>
      </PageSection>
    </Page>
  );
}
