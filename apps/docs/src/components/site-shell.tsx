"use client";

import { useEffect, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandLockup } from "@allfitone/react/brand";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@allfitone/react/components/sidebar";
import { FoundationIcon } from "@allfitone/react/icons";

import { ThemeToggle } from "@/components/theme-toggle";
import { explorerReleaseLabel } from "@/lib/release";
import {
  getAdjacentPages,
  normalizePath,
  siteNavigation,
} from "@/lib/site-navigation";

function AdaptiveBrandLockup() {
  return (
    <span className="brand-lockup" aria-hidden="true">
      <BrandLockup className="brand-lockup__asset brand-lockup__asset--dark" surface="dark" />
      <BrandLockup className="brand-lockup__asset brand-lockup__asset--light" surface="light" />
    </span>
  );
}

function SiteSidebar() {
  const pathname = normalizePath(usePathname());
  const { isMobile, setOpenMobile } = useSidebar();
  const closeMobileNavigation = () => {
    if (isMobile) setOpenMobile(false);
  };

  // The list is taller than a laptop viewport, so the current page can sit
  // below the fold of the sidebar after a direct visit. Only the sidebar's own
  // scroller moves: the document must stay where the reader left it.
  useEffect(() => {
    const current = document.querySelector<HTMLElement>('.site-sidebar [aria-current="page"]');
    const scroller = current?.closest<HTMLElement>('[data-slot="sidebar-content"]');
    if (!current || !scroller) return;

    const frame = scroller.getBoundingClientRect();
    const link = current.getBoundingClientRect();
    if (link.top < frame.top) scroller.scrollTop -= frame.top - link.top + 8;
    else if (link.bottom > frame.bottom) scroller.scrollTop += link.bottom - frame.bottom + 8;
  }, [pathname]);

  return (
    <Sidebar className="site-sidebar" role="navigation" aria-label="Design system navigation">
      <SidebarHeader className="site-sidebar__header">
        <Link
          className="site-sidebar__brand"
          href="/"
          aria-label="Allfit One Design System home"
          onClick={closeMobileNavigation}
        >
          <AdaptiveBrandLockup />
          <span>Design System</span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {siteNavigation.map((group) => (
          <SidebarGroup key={group.label ?? "overview"}>
            {group.label ? <SidebarGroupLabel>{group.label}</SidebarGroupLabel> : null}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.links.map((link) => {
                  const isCurrent = link.href === pathname;

                  return (
                    <SidebarMenuItem key={link.href}>
                      <SidebarMenuButton
                        isActive={isCurrent}
                        render={
                          <Link
                            href={link.href}
                            aria-current={isCurrent ? "page" : undefined}
                            onClick={closeMobileNavigation}
                          />
                        }
                      >
                        <span>{link.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}

function SiteMobileHeader() {
  return (
    <header className="site-mobile-header">
      <SidebarTrigger
        className="site-mobile-header__trigger"
        icon="menu"
        aria-label="Open design system navigation"
      />
      <Link className="site-mobile-header__brand" href="/" aria-label="Allfit One Design System home">
        <AdaptiveBrandLockup />
      </Link>
    </header>
  );
}

/** Previous and next page in sidebar order, so a reader can walk the guide. */
function SitePageNavigation() {
  const { previous, next } = getAdjacentPages(normalizePath(usePathname()));
  if (!previous && !next) return null;

  return (
    <nav className="site-page-nav" aria-label="Previous and next page">
      {previous ? (
        <Link className="site-page-nav__link" href={previous.href} rel="prev">
          <FoundationIcon name="back" decorative />
          <span>
            <small>Previous</small>
            <strong>{previous.label}</strong>
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link className="site-page-nav__link" href={next.href} rel="next" data-direction="next">
          <span>
            <small>Next</small>
            <strong>{next.label}</strong>
          </span>
          <FoundationIcon name="forward" decorative />
        </Link>
      ) : null}
    </nav>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        Allfit One Design System <span>{explorerReleaseLabel}</span>
      </p>
      {/* The theme switch lives here and not in the sidebar, which carries
          navigation only. */}
      <div className="site-footer__actions">
        <ThemeToggle />
        <a className="site-footer__top" data-slot="back-to-top" href="#top">
          Back to top
          <FoundationIcon name="collapse" decorative />
        </a>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider
      className="site-shell"
      style={{ "--sidebar-width": "16rem" } as CSSProperties}
    >
      <a className="skip-link" href="#content">Skip to content</a>
      <SiteSidebar />
      <SidebarInset as="div" className="site-frame">
        <SiteMobileHeader />
        <main id="content" className="site-main" tabIndex={-1}>
          {children}
          <SitePageNavigation />
        </main>
        <SiteFooter />
      </SidebarInset>
    </SidebarProvider>
  );
}
