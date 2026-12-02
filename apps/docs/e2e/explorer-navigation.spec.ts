import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const categoryRoutes = [
  "/components/actions",
  "/components/navigation",
  "/components/forms",
  "/components/selection",
  "/components/data-display",
  "/components/signature",
  "/components/overlays",
  "/components/feedback",
] as const;

const foundationRoutes = [
  "/foundations/brand",
  "/foundations/color",
  "/foundations/typography",
  "/foundations/iconography",
  "/foundations/spacing",
  "/foundations/elevation",
  "/foundations/motion",
] as const;

test("serves the overview at the root and leads to both halves of the guide", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "Allfit One Design System" })).toBeVisible();

  const doors = page.getByRole("navigation", { name: "Sections of the guide" });
  await expect(doors.getByRole("link", { name: /Foundations/ })).toHaveAttribute("href", "/foundations/brand");
  // The counts come from the catalog, so the sentence cannot drift from it.
  const components = doors.getByRole("link", { name: /Components/ });
  await expect(components).toContainText(`in ${categoryRoutes.length} categories`);
  const promised = Number(/(\d+) components/.exec((await components.textContent()) ?? "")?.[1]);
  expect(promised).toBeGreaterThan(0);

  await components.click();
  await expect(page).toHaveURL(/\/components$/);
  // Waits for the list: counting it at once would read the index half painted.
  await expect(page.locator(".component-index__list a")).toHaveCount(promised);
});

test("marks the current page in the sidebar and walks the guide in order", async ({ page }) => {
  const sidebar = page.getByRole("navigation", { name: "Design system navigation" });

  for (const [route, label] of [
    ["/", "Overview"],
    ["/foundations/color", "Color"],
    ["/components", "All components"],
    ["/components/overlays", "Overlays"],
  ] as const) {
    await page.goto(route);
    const current = sidebar.locator('[aria-current="page"]');
    await expect(current).toHaveCount(1);
    await expect(current).toHaveText(label);
    await expect(current).toBeInViewport();
  }

  await page.goto("/foundations/motion");
  const sequence = page.getByRole("navigation", { name: "Previous and next page" });
  await expect(sequence.getByRole("link", { name: /Previous\s*Elevation/ })).toHaveAttribute("href", "/foundations/elevation");
  await sequence.getByRole("link", { name: /Next\s*All components/ }).click();
  await expect(page).toHaveURL(/\/components$/);
  await expect(page.getByRole("heading", { level: 1, name: "Components" })).toBeVisible();
});

test("keeps links to the retired single-page foundations working", async ({ page }) => {
  for (const [legacy, target] of [
    ["/ui-foundation#type", /\/foundations\/typography$/],
    ["/ui-foundation#brand-assets", /\/foundations\/brand$/],
    ["/ui-foundation#radius", /\/foundations\/spacing#radius$/],
    // Never back to `/`: the CDN used to redirect `/` here, which would loop.
    ["/ui-foundation", /\/foundations\/brand$/],
  ] as const) {
    await page.goto(legacy);
    await expect(page).toHaveURL(target);
  }
});

test("answers an unknown address with the guide's own not-found page", async ({ page }) => {
  const response = await page.goto("/foundations/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
  await page.getByRole("link", { name: "Go to the overview" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("documents only custom properties the token stylesheet defines", async ({ page }) => {
  for (const route of foundationRoutes) {
    await page.goto(route);
    const unresolved = await page.locator("[data-token-variable]").evaluateAll((elements) => {
      const root = getComputedStyle(document.documentElement);
      return elements
        .map((element) => element.getAttribute("data-token-variable") ?? "")
        .filter((name) => root.getPropertyValue(name).trim() === "");
    });
    expect(unresolved, `${route} documents variables that do not exist`).toEqual([]);
  }

  // A page that lists no variable at all would pass the loop above for nothing.
  await page.goto("/foundations/color");
  expect(await page.locator("[data-token-variable]").count()).toBeGreaterThan(80);
});

test("copies a documented name and confirms it", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/foundations/color");

  const copy = page.getByRole("button", { name: "Copy --afo-color-brand-primary" });
  const box = await copy.boundingBox();
  expect(box?.height).toBeGreaterThanOrEqual(44);
  await copy.click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("--afo-color-brand-primary");
  await expect(page.locator(".copy-code[data-copied]").getByRole("status")).toHaveText("Copied");

  await page.goto("/components/actions");
  await page.getByRole("button", { name: "Copy @allfitone/react/components/button" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("@allfitone/react/components/button");
});

test("filters the icon catalog by semantic or source name", async ({ page }) => {
  await page.goto("/foundations/iconography");
  const search = page.getByRole("searchbox", { name: "Search by semantic or Lucide name" });
  const total = await page.locator(".icon-token").count();
  expect(total).toBeGreaterThan(100);

  await search.fill("dumbbell");
  await expect(page.locator(".icon-token").first()).toBeVisible();
  expect(await page.locator(".icon-token").count()).toBeLessThan(total);

  await search.fill("no such icon");
  await expect(page.locator(".icon-token")).toHaveCount(0);
  await expect(page.getByText("No icons match this search.")).toBeVisible();
});

test("loads the index and category routes at the intended position", async ({ page }) => {
  await page.goto("/components");
  await expect(page.getByRole("heading", { level: 1, name: "Components" })).toBeVisible();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.locator(".component-entry")).toHaveCount(0);

  const desktopHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  expect(desktopHeight).toBeLessThanOrEqual(6_039);

  await page.goto("/components/navigation");
  await expect(page.getByRole("heading", { level: 1, name: "Navigation" })).toBeVisible();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);

  await page.goto("/components/navigation#command");
  const commandHeading = page.locator("#command h2");
  await expect(commandHeading).toBeFocused();
  // The scroll is still under way when the heading takes focus.
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/components");
  const mobileDimensions = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(mobileDimensions.height).toBeLessThanOrEqual(9_235);
  expect(mobileDimensions.scrollWidth).toBeLessThanOrEqual(mobileDimensions.clientWidth);
});

test("documents every component in the same order and without ordinal chrome", async ({ page }) => {
  for (const route of categoryRoutes) {
    await page.goto(route);
    await expect(page.locator(".catalog-category__header h1")).toBeVisible();

    // Name, description, where it comes from, one framed example, its contract.
    const entries = await page.locator(".component-entry").evaluateAll((articles) =>
      articles.map((article) => ({
        id: article.id,
        parts: [...article.children].map((child) => child.className.split(" ")[0]),
        heading: article.querySelectorAll(":scope > .component-entry__header h2").length,
        source: article.querySelectorAll(
          ":scope > .component-entry__header > .copy-code, :scope > .component-entry__header > .component-entry__composition",
        ).length,
        contract: article.querySelectorAll(":scope > .component-entry__contract li").length,
      })),
    );
    expect(entries.length, `${route} lists components`).toBeGreaterThan(0);
    for (const entry of entries) {
      expect(entry.parts, `${entry.id} structure`).toEqual([
        "component-entry__header",
        "component-demo",
        "component-entry__contract",
      ]);
      expect(entry.heading, `${entry.id} heading`).toBe(1);
      expect(entry.source, `${entry.id} source`).toBe(1);
      expect(entry.contract, `${entry.id} contract`).toBeGreaterThan(0);
    }

    // The catalog numerals and three-letter codes are gone from the guide's own
    // chrome. Examples are left out: components set `data-index` on their items.
    const chrome = page.locator(".catalog-category__header, .component-entry__header, .component-local-nav");
    await expect(chrome.locator("[data-index]")).toHaveCount(0);
    await expect(chrome.filter({ hasText: /\b\d{2}\.\d{2}\b/ })).toHaveCount(0);
    await expect(chrome.locator('[data-slot="badge"]')).toHaveCount(0);
  }
});

test("preserves legacy hashes and canonical component deep links", async ({ page }) => {
  await page.goto("/components#calendar");
  await expect(page).toHaveURL(/\/components\/selection#calendar$/);
  await expect(page.locator("#calendar h2")).toBeFocused();

  await page.goto("/components#navigation");
  await expect(page).toHaveURL(/\/components\/navigation$/);
});

test("searches and filters the static registry through shareable URLs", async ({ page }) => {
  await page.goto("/components");
  const search = page.getByRole("searchbox", { name: "Search by name, contract or import" });
  await search.fill("keyboard");
  await expect(page).toHaveURL(/\?q=keyboard$/);
  await expect(page.getByRole("link", { name: /Command \+ CommandDialog/ })).toBeVisible();

  await search.fill("zzzz");
  await expect(page.getByText("No components match this search.")).toBeVisible();

  await search.fill("");
  await page.getByRole("combobox", { name: "Category" }).click();
  await page.getByRole("option", { name: "Data display", exact: true }).click();
  await expect(page).toHaveURL(/\?category=data-display$/);
  const results = page.locator(".component-index__list");
  await expect(results.getByRole("link", { name: /DataTable/ })).toBeVisible();
  await expect(results.getByRole("link", { name: /Calendar/ })).toHaveCount(0);

  await results.getByRole("link", { name: /DataTable/ }).click();
  await expect(page).toHaveURL(/\/components\/data-display#data-table$/);
  await expect(page.locator("#data-table h2")).toBeFocused();
});

test("keeps category search, sequence and focus usable on compact screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/components/selection#calendar");
  const navigator = page.getByRole("navigation", { name: "Selection component navigation" });
  await expect(page.locator("#calendar h2")).toBeFocused();

  const next = navigator.getByRole("link", { name: "Next component: Tabs" });
  const nextBox = await next.boundingBox();
  expect(nextBox?.width).toBeGreaterThanOrEqual(44);
  expect(nextBox?.height).toBeGreaterThanOrEqual(44);
  await next.click();
  await expect(page).toHaveURL(/#tabs$/);
  await expect(page.locator("#tabs h2")).toBeFocused();

  const searchTrigger = navigator.getByRole("button", { name: "Search components" });
  const searchBox = await searchTrigger.boundingBox();
  expect(searchBox?.width).toBeGreaterThanOrEqual(44);
  expect(searchBox?.height).toBeGreaterThanOrEqual(44);
  await searchTrigger.click();
  const commandSearch = page.getByRole("combobox", { name: "Search components" });
  await commandSearch.fill("combobox");
  await page.getByRole("option", { name: "Combobox" }).click();
  await expect(page).toHaveURL(/#combobox$/);
  await expect(page.locator("#combobox h2")).toBeFocused();

  await navigator.getByRole("combobox", { name: "Component category" }).click();
  await page.getByRole("option", { name: "Navigation", exact: true }).click();
  await expect(page).toHaveURL(/\/components\/navigation$/);
  const overflow = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  expect(overflow.scroll).toBeLessThanOrEqual(overflow.client);
});

test("fits every page of the guide to a phone without sideways scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const route of ["/", ...foundationRoutes, "/components", ...categoryRoutes]) {
    await page.goto(route);
    const overflow = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    expect(overflow.scroll, `${route} scrolls sideways`).toBeLessThanOrEqual(overflow.client);
  }
});

test("uses the system theme first and persists manual choices across routes and tabs", async ({ page, context }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/components");
  await expect(page.locator("html")).toHaveAttribute("data-afo-theme", "light");

  const secondPage = await context.newPage();
  await secondPage.emulateMedia({ colorScheme: "light" });
  await secondPage.goto("/foundations/color");
  await page.getByRole("button", { name: "dark", exact: true }).click();
  await expect(secondPage.locator("html")).toHaveAttribute("data-afo-theme", "dark");

  await page.goto("/foundations/color");
  await expect(page.locator("html")).toHaveAttribute("data-afo-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-afo-theme", "dark");

  await page.evaluate(() => localStorage.setItem("afo-explorer-theme-v1", "invalid"));
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-afo-theme", "light");
  await secondPage.close();
});

test("keeps audited landmark rules clean across the Explorer", async ({ page }) => {
  test.setTimeout(180_000);
  for (const route of ["/", ...foundationRoutes, "/components", ...categoryRoutes]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withRules(["landmark-unique", "region", "landmark-main-is-top-level"])
      .analyze();
    expect(results.violations, `${route} landmark violations`).toEqual([]);
  }
});

test("keeps every category free of serious WCAG violations in both themes", async ({ page }) => {
  test.setTimeout(180_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of categoryRoutes) {
    await page.goto(route);
    for (const theme of ["dark", "light"] as const) {
      await page.getByRole("button", { name: theme, exact: true }).click();
      await expect(page.locator("html")).toHaveAttribute("data-afo-theme", theme);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      const blocking = results.violations.filter(({ impact }) => impact === "serious" || impact === "critical");
      expect(blocking, `${route} ${theme} blocking violations`).toEqual([]);
    }
  }
});
