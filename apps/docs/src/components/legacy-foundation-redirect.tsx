"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { foundationHref, legacyFoundationAnchors } from "@/lib/site-navigation";

/**
 * `/ui-foundation` was one page with a section per topic. A static export
 * cannot read the fragment on the server, so the old anchors are resolved here.
 *
 * The fallback is a foundation page and never `/`: the CDN used to redirect
 * `/` to this address, and sending the reader back there would loop for as
 * long as that redirect is in place.
 */
export function LegacyFoundationRedirect() {
  const router = useRouter();

  useEffect(() => {
    const anchor = decodeURIComponent(window.location.hash.slice(1));
    router.replace(legacyFoundationAnchors[anchor] ?? foundationHref("brand"));
  }, [router]);

  return null;
}
