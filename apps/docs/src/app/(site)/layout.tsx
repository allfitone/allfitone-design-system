import type { ReactNode } from "react";

import { SiteShell } from "@/components/site-shell";

/**
 * Every page of the guide shares one shell, so the sidebar keeps its scroll
 * position and its state while the reader moves between pages. The pattern
 * demos under `/patterns` render full-screen product shells and stay outside.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
