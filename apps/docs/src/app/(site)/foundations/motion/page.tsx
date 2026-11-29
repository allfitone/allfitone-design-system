import type { Metadata } from "next";

import { motion, semanticMotion } from "@allfitone/react/tokens";

import { BrandMotionSpecimen } from "@/components/brand-motion-specimen";
import { MotionDurations } from "@/components/motion-durations";
import { Page, PageHeader, PageSection } from "@/components/site-page";
import { TokenCell, TokenRow, TokenTable, TokenVariable } from "@/components/token-table";
import { getFoundationPage } from "@/lib/site-navigation";
import { cssVariable, easingValue } from "@/lib/token-reference";

const page = getFoundationPage("motion");

export const metadata: Metadata = {
  title: `${page.label} | Allfit One Design System`,
  description: page.description,
};

const sections = [
  { id: "brand-entrance", label: "Brand entrance" },
  { id: "durations", label: "Durations" },
  { id: "easing", label: "Easing" },
  { id: "roles", label: "Roles" },
] as const;

export default function MotionPage() {
  return (
    <Page>
      <PageHeader title={page.label} description={page.description} sections={sections} />

      <PageSection id="brand-entrance" title="Brand entrance">
        <BrandMotionSpecimen />
      </PageSection>

      <PageSection
        id="durations"
        title="Durations"
        description="Play every duration over the same distance to compare them."
      >
        <MotionDurations />
      </PageSection>

      <PageSection id="easing" title="Easing">
        <TokenTable label="Easing curves" columns={["Curve", "CSS variable", "Value"]}>
          {Object.entries(motion.easing).map(([name, value]) => (
            <TokenRow key={name}>
              <TokenCell>{name}</TokenCell>
              <TokenCell><TokenVariable name={cssVariable("motion-easing", name)} /></TokenCell>
              <TokenCell>{easingValue(value)}</TokenCell>
            </TokenRow>
          ))}
        </TokenTable>
      </PageSection>

      <PageSection
        id="roles"
        title="Roles"
        description="A role pairs one duration with one curve. With reduced motion every role resolves to 0 ms."
      >
        <TokenTable label="Motion roles" columns={["Role", "Duration variable", "Easing variable", "Duration", "Curve"]}>
          {Object.entries(semanticMotion).map(([name, role]) => (
            <TokenRow key={name}>
              <TokenCell>{name}</TokenCell>
              <TokenCell><TokenVariable name={cssVariable("motion", name, "duration")} /></TokenCell>
              <TokenCell><TokenVariable name={cssVariable("motion", name, "easing")} /></TokenCell>
              <TokenCell>{role.duration} ms</TokenCell>
              <TokenCell>{easingValue(role.easing)}</TokenCell>
            </TokenRow>
          ))}
        </TokenTable>
      </PageSection>
    </Page>
  );
}
