import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const fullPageScreenshotOptions = {
  fullPage: true,
  maxDiffPixelRatio: 0.0001,
  timeout: 15_000,
} as const;

const foundationPages = [
  ["/foundations/brand", "Brand"],
  ["/foundations/color", "Color"],
  ["/foundations/typography", "Typography"],
  ["/foundations/iconography", "Iconography"],
  ["/foundations/spacing", "Spacing & radius"],
  ["/foundations/elevation", "Elevation"],
  ["/foundations/motion", "Motion"],
] as const;

/** The guide shows the shared maturity label and never a package version. */
async function verifyExplorerVersion(page: Page) {
  await expect(page.locator(".site-footer")).toContainText("Allfit One Design System v0");
  await expect(page.locator("body")).not.toContainText(/\bv\d+\.\d+\.\d+\b/);
}

/**
 * The theme switch sits in the page footer, so reaching it takes the page to
 * its end. The reader's position is put back before the test goes on.
 */
async function chooseTheme(page: Page, theme: "dark" | "light") {
  const position = await page.evaluate(() => window.scrollY);
  await page.locator(".site-footer").getByRole("button", { name: theme, exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-afo-theme", theme);
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), position);
}

async function openCategory(page: Page, category: string, heading: string) {
  await page.goto(`/components/${category}`);
  await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  await page.goto("/components");
  await expect(page.getByRole("heading", { level: 1, name: "Components" })).toBeVisible();
});

test("documents responsive setup and choice contracts", async ({ page }) => {
  await openCategory(page, "navigation", "Navigation");
  const setup = page.locator("#setup-shell");
  await expect(setup.getByRole("list", { name: "Setup progress" })).toBeVisible();
  await expect(setup.locator('[data-slot="setup-progress-step"][data-status="current"]')).toHaveAttribute("aria-current", "step");

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(setup.locator('[data-slot="setup-panel"]')).toBeVisible();
  expect(await setup.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(0);

  await openCategory(page, "selection", "Selection");
  const choice = page.getByRole("button", { name: /Independent practice/ });
  const box = await choice.boundingBox();
  expect(box?.height).toBeGreaterThanOrEqual(44);
  await choice.focus();
  await expect(choice).toBeFocused();

  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await choice.focus();
  expect(await choice.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe("none");
});

test("applies the public application baseline and product font bridge", async ({ page }) => {
  const baseline = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const body = getComputedStyle(document.body);
    const sample = document.createElement("div");
    document.body.append(sample);
    const sampleBoxSizing = getComputedStyle(sample).boxSizing;
    sample.remove();

    return {
      bodyFont: body.fontFamily,
      bodyMargin: body.margin,
      bodyBackground: body.backgroundColor,
      displayFont: root.getPropertyValue("--afo-font-family-display").trim(),
      sampleBoxSizing,
    };
  });

  expect(baseline.bodyMargin).toBe("0px");
  expect(baseline.sampleBoxSizing).toBe("border-box");
  expect(baseline.displayFont).not.toBe("");
  expect(baseline.bodyFont).toContain("Manrope");
  expect(baseline.bodyBackground).not.toBe("rgba(0, 0, 0, 0)");
});

test("supports both themes without serious accessibility violations", async ({ page }) => {
  test.setTimeout(45_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const theme of ["dark", "light"] as const) {
    await page.getByRole("button", { name: theme, exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("data-afo-theme", theme);
    await page.waitForTimeout(50);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    const blocking = results.violations.filter((violation) =>
      violation.impact === "serious" || violation.impact === "critical",
    );
    expect(blocking).toEqual([]);
  }
});

test("keeps the overview and every foundation accessible in both themes", async ({ page }) => {
  test.setTimeout(180_000);
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const [route, heading] of [["/", "Allfit One Design System"], ...foundationPages] as const) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1, name: heading, exact: true })).toBeVisible();

    for (const theme of ["dark", "light"] as const) {
      await page.getByRole("button", { name: theme, exact: true }).click();
      await expect(page.locator("html")).toHaveAttribute("data-afo-theme", theme);
      await page.waitForTimeout(50);

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      const blocking = results.violations.filter((violation) =>
        violation.impact === "serious" || violation.impact === "critical",
      );
      expect(blocking, `${route} ${theme} blocking violations`).toEqual([]);
    }
  }
});

test("keeps visible Explorer text at the 12 px minimum", async ({ page }) => {
  for (const route of ["/", "/components", ...foundationPages.map(([route]) => route)]) {
    await page.goto(route);
    const undersized = await page.locator("body *").evaluateAll((elements) =>
      elements.flatMap((element) => {
        const styles = getComputedStyle(element);
        const bounds = element.getBoundingClientRect();
        const hasDirectText = [...element.childNodes].some(
          (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
        );

        if (
          !hasDirectText ||
          styles.display === "none" ||
          styles.visibility === "hidden" ||
          bounds.width === 0 ||
          bounds.height === 0 ||
          Number.parseFloat(styles.fontSize) >= 12
        ) {
          return [];
        }

        return [{
          element: element.tagName.toLowerCase(),
          text: element.textContent?.trim().replace(/\s+/g, " ").slice(0, 80),
          fontSize: styles.fontSize,
        }];
      }),
    );

    expect(undersized, `${route} undersized text`).toEqual([]);
  }
});

test("keeps the index searchable without mounting live specimens", async ({ page }) => {
  await expect(page.getByRole("search")).toBeVisible();
  await expect(page.locator(".component-entry")).toHaveCount(0);
  await page.getByRole("searchbox", { name: "Search by name, contract or import" }).fill("calendar");
  await expect(page.getByRole("link", { name: /Calendar/ })).toHaveAttribute("href", "/components/selection#calendar");
});

test("contains dialog focus and returns it to the trigger", async ({ page }) => {
  await openCategory(page, "overlays", "Overlays");
  await chooseTheme(page, "dark");
  const trigger = page.getByRole("button", { name: "Edit member" });
  await trigger.focus();
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("dialog", { name: "Edit member" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("textbox", { name: "Display name" })).toBeVisible();

  const accessibility = await new AxeBuilder({ page }).include("[role=dialog]").analyze();
  expect(accessibility.violations.filter(({ impact }) => impact === "serious" || impact === "critical")).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("filters shared commands and composes the global dialog shortcut", async ({ page }) => {
  await openCategory(page, "navigation", "Navigation");
  const specimen = page.locator("#command");
  const inlineCommand = specimen.locator('[data-slot="command"]').first();
  const input = inlineCommand.getByRole("combobox", {
    name: "Search quick workspace commands",
  });

  await input.fill("schedule");
  await expect(
    inlineCommand.getByRole("option", { name: /Today’s schedule/ })
  ).toBeVisible();
  await expect(
    inlineCommand.getByRole("option", { name: /Member directory/ })
  ).toHaveCount(0);

  await input.fill("permission");
  await expect(
    inlineCommand.getByRole("option", {
      name: /Publish organization template/,
    })
  ).toHaveAttribute("aria-disabled", "true");

  await input.fill("not a real command");
  await expect(
    inlineCommand.getByText(
      "No commands match this search. Try a member, session or program."
    )
  ).toBeVisible();

  await input.fill("");
  await input.focus();
  await page.keyboard.press("Control+k");

  const dialog = page.getByRole("dialog", {
    name: "Workspace command menu",
  });
  await expect(dialog).toBeVisible();
  const dialogInput = dialog.getByRole("combobox", {
    name: "Search global workspace commands",
  });
  await expect(dialogInput).toBeFocused();
  await dialogInput.fill("invite");
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();
  await expect(input).toBeFocused();
  await expect(
    specimen.locator(".command-specimen__footer").getByText(
      "Invite member",
      { exact: true }
    )
  ).toBeVisible();

  const selectedTarget = inlineCommand
    .locator('[data-slot="command-item"][data-selected="true"]')
    .first();
  const targetBox = await selectedTarget.boundingBox();
  expect(targetBox?.height).toBeGreaterThanOrEqual(44);

  const accessibility = await new AxeBuilder({ page }).include("#command").analyze();
  expect(
    accessibility.violations.filter(
      ({ impact }) => impact === "serious" || impact === "critical"
    )
  ).toEqual([]);
});

test("keeps popover content opaque, non-modal and collision-aware", async ({ page }) => {
  await openCategory(page, "overlays", "Overlays");
  await chooseTheme(page, "dark");
  const specimen = page.locator("#popover");
  const trigger = specimen.getByRole("button", { name: "View member context" });
  await trigger.focus();
  await page.keyboard.press("Enter");

  const popover = page.getByRole("dialog", { name: "Camila Torres" });
  await expect(popover).toBeVisible();
  await expect(popover.getByRole("button", { name: "Done" })).toBeFocused();
  expect(
    await popover.evaluate((element) => {
      const styles = getComputedStyle(element);
      return {
        backgroundColor: styles.backgroundColor,
        opacity: styles.opacity,
        zIndex: Number(styles.zIndex),
      };
    }),
  ).toEqual({
    backgroundColor: "rgb(11, 20, 29)",
    opacity: "1",
    zIndex: 50,
  });

  await page.keyboard.press("Escape");
  await expect(popover).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.setViewportSize({ width: 320, height: 800 });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const bounds = await popover.boundingBox();
  expect(bounds?.x).toBeGreaterThanOrEqual(0);
  expect((bounds?.x ?? 0) + (bounds?.width ?? 0)).toBeLessThanOrEqual(320);

  const triggerBox = await trigger.boundingBox();
  expect(triggerBox?.height).toBeGreaterThanOrEqual(44);
  await page.mouse.click(2, 2);
  await expect(popover).toBeHidden();
});

test("operates composite selection controls from the keyboard", async ({ page }) => {
  await openCategory(page, "selection", "Selection");
  const toggleGroup = page.locator("#toggle-group");
  const spanishToggle = toggleGroup.getByRole("button", { name: "ES", exact: true });
  const englishToggle = toggleGroup.getByRole("button", { name: "EN", exact: true });
  await spanishToggle.focus();
  await page.keyboard.press("ArrowRight");
  await expect(englishToggle).toBeFocused();
  await page.keyboard.press("Space");
  await expect(englishToggle).toHaveAttribute("aria-pressed", "true");
  await expect(spanishToggle).toHaveAttribute("aria-pressed", "false");

  const historyTab = page.getByRole("tab", { name: "Completed sessions" });
  await page.getByRole("tab", { name: "Training overview" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(historyTab).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(historyTab).toHaveAttribute("aria-selected", "true");

  const select = page.getByRole("combobox", { name: "Program" });
  await select.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(select).not.toHaveText("");
});

test("types and lists times of day from the keyboard", async ({ page }) => {
  await openCategory(page, "selection", "Selection");
  const specimen = page.locator("#time-picker");
  const field = specimen.locator('[data-slot="time-picker"]').first();
  const input = field.getByLabel("Start time");

  await expect(input).toHaveValue("06:30");
  await field.getByRole("button", { name: "Open time list" }).click();

  const list = page.getByRole("listbox", { name: "Choose a time" });
  await expect(list).toBeFocused();
  await expect(page.getByRole("option", { name: "06:30" })).toHaveAttribute(
    "aria-selected",
    "true"
  );
  await expect(page.getByRole("option", { name: "06:30" })).toBeInViewport();
  await list.press("PageDown");
  await list.press("ArrowDown");
  await list.press("Enter");
  await expect(list).toBeHidden();
  await expect(input).toHaveValue("07:45");
  await expect(specimen.getByText("07:45", { exact: true })).toBeVisible();

  await input.fill("25:00");
  await input.press("Enter");
  await expect(field.getByRole("alert")).toHaveText(
    "Enter a valid time in HH:MM format."
  );
  await expect(input).toHaveAttribute("aria-invalid", "true");

  await input.fill("9:05");
  await input.press("Enter");
  await expect(input).toHaveValue("09:05");
  await expect(input).not.toHaveAttribute("aria-invalid");
});

test("parses date picker input and keeps its calendar bounded", async ({ page }) => {
  await openCategory(page, "selection", "Selection");
  const specimen = page.locator("#date-picker");
  const field = specimen.locator('[data-slot="date-picker"]').first();
  const input = field.getByLabel("Session date");
  const trigger = field.getByRole("button", { name: "Open calendar" });

  await expect(input).toHaveValue("08/18/2026");
  await trigger.click();

  const dialog = page.getByRole("dialog", { name: "Session date calendar" });
  await expect(dialog).toBeVisible();
  await dialog
    .getByRole("button", { name: /Thursday, August 20th, 2026/i })
    .click();
  await expect(dialog).toBeHidden();
  await expect(input).toHaveValue("08/20/2026");
  await expect(
    specimen.getByText("Thu, Aug 20", { exact: true })
  ).toBeVisible();

  await field.getByRole("button", { name: "Clear date" }).click();
  await expect(input).toBeFocused();
  await input.fill("08/27/2026");
  await input.press("Enter");
  await expect(field.getByRole("alert")).toHaveText(
    "That date is unavailable."
  );
  await expect(input).toHaveAttribute("aria-invalid", "true");

  await input.fill("08/25/2026");
  await input.press("Enter");
  await expect(input).toHaveValue("08/25/2026");
  await expect(input).not.toHaveAttribute("aria-invalid");

  const triggerBox = await trigger.boundingBox();
  expect(triggerBox?.width).toBeGreaterThanOrEqual(44);
  expect(triggerBox?.height).toBeGreaterThanOrEqual(44);

  await page.setViewportSize({ width: 320, height: 800 });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const bounds = await dialog.boundingBox();
  expect(bounds?.x).toBeGreaterThanOrEqual(0);
  expect((bounds?.x ?? 0) + (bounds?.width ?? 0)).toBeLessThanOrEqual(320);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("selects calendar dates and ranges with 44 px keyboard targets", async ({ page }) => {
  await openCategory(page, "selection", "Selection");
  const specimen = page.locator("#calendar");
  const single = specimen.locator(
    '[data-slot="calendar"][aria-label="Session calendar"]',
  );
  const range = specimen.locator(
    '[data-slot="calendar"][aria-label="Training block calendar"]',
  );
  const august20 = single.getByRole("button", {
    name: /Thursday, August 20th, 2026/i,
  });

  await august20.click();
  await expect(specimen.getByText("Thu, Aug 20", { exact: true })).toBeVisible();
  await expect(august20).toHaveAttribute("data-selected-single", "true");

  await august20.focus();
  await page.keyboard.press("ArrowRight");
  const august21 = single.getByRole("button", {
    name: /Friday, August 21st, 2026/i,
  });
  await expect(august21).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(specimen.getByText("Fri, Aug 21", { exact: true })).toBeVisible();

  const unavailable = single.getByRole("button", {
    name: /Thursday, August 27th, 2026/i,
  });
  await expect(unavailable).toBeDisabled();

  const targetBox = await august21.boundingBox();
  const navigationBox = await single
    .getByRole("button", { name: "Go to the Next Month" })
    .boundingBox();
  for (const [name, box] of [
    ["calendar day", targetBox],
    ["calendar navigation", navigationBox],
  ] as const) {
    expect(box?.width, `${name} width`).toBeGreaterThanOrEqual(44);
    expect(box?.height, `${name} height`).toBeGreaterThanOrEqual(44);
  }

  await expect(
    range.getByRole("button", { name: /Monday, September 7th, 2026/i }),
  ).toHaveAttribute("data-range-start", "true");
  await expect(
    range.getByRole("button", { name: /Friday, September 18th, 2026/i }),
  ).toHaveAttribute("data-range-end", "true");

  await range
    .getByRole("button", { name: /Monday, September 21st, 2026/i })
    .click();
  await range
    .getByRole("button", { name: /Friday, September 25th, 2026/i })
    .click();
  await expect(
    specimen.getByText("Mon, Sep 21 – Fri, Sep 25", { exact: true }),
  ).toBeVisible();

  await page.setViewportSize({ width: 320, height: 800 });
  await range.scrollIntoViewIfNeeded();
  expect(
    await range.locator(".rdp-months").evaluate(
      (element) => getComputedStyle(element).flexDirection,
    ),
  ).toBe("column");
  const rangeOverflow = await range.evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
  }));
  expect(rangeOverflow.scrollWidth).toBeGreaterThanOrEqual(
    rangeOverflow.clientWidth,
  );
  const pageWidth = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(pageWidth.document).toBeLessThanOrEqual(pageWidth.viewport);
});

test("filters rich combobox options and exposes multiple and remote states", async ({ page }) => {
  await openCategory(page, "selection", "Selection");
  await chooseTheme(page, "dark");
  const specimen = page.locator("#combobox");
  const leadCoach = specimen.locator("#lead-coach-combobox");

  await leadCoach.focus();
  await leadCoach.fill("Valentina");
  const popup = page.locator('[data-slot="combobox-content"]');
  await expect(page.getByRole("option", { name: /Valentina Gómez de la Torre/ })).toBeVisible();
  expect(
    await popup.evaluate((element) => {
      const styles = getComputedStyle(element);
      return {
        backgroundColor: styles.backgroundColor,
        opacity: styles.opacity,
        zIndex: Number(styles.zIndex),
      };
    }),
  ).toEqual({
    backgroundColor: "rgb(11, 20, 29)",
    opacity: "1",
    zIndex: 50,
  });
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(leadCoach).toHaveValue("Valentina Gómez de la Torre");

  const clear = specimen.getByRole("button", { name: "Clear lead coach" });
  const clearBox = await clear.boundingBox();
  expect(clearBox?.width).toBeGreaterThanOrEqual(44);
  expect(clearBox?.height).toBeGreaterThanOrEqual(44);
  await clear.click();
  await expect(leadCoach).toHaveValue("");

  const multiple = specimen.locator("#session-coaches-combobox");
  await multiple.click();
  await page.getByRole("option", { name: /Mateo Ruiz/ }).click();
  await page.keyboard.press("Escape");
  const removeMateo = specimen.getByRole("button", { name: "Remove Mateo Ruiz" });
  await expect(removeMateo).toBeVisible();
  const removeBox = await removeMateo.boundingBox();
  expect(removeBox?.width).toBeGreaterThanOrEqual(44);
  expect(removeBox?.height).toBeGreaterThanOrEqual(44);
  await removeMateo.click();
  await expect(removeMateo).toHaveCount(0);

  const stateSelect = specimen.getByRole("combobox", { name: "Preview combobox remote state" });
  const remote = specimen.locator("#remote-coach-combobox");

  await stateSelect.click();
  await page.getByRole("option", { name: "Loading", exact: true }).click();
  await remote.click();
  await expect(page.getByText("Loading remote coaches", { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");

  await stateSelect.click();
  await page.getByRole("option", { name: "Empty", exact: true }).click();
  await remote.click();
  await expect(page.getByText("No remote coaches are available.", { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");

  await stateSelect.click();
  await page.getByRole("option", { name: "Error", exact: true }).click();
  await expect(remote).toHaveAttribute("aria-invalid", "true");
  await remote.click();
  await expect(page.getByRole("alert")).toContainText("Remote directory could not be loaded.");
});

test("keeps table sorting, selection and result states explicit", async ({ page }) => {
  await openCategory(page, "data-display", "Data display");
  const table = page.getByRole("table", { name: "Members" });
  const region = page.getByRole("region", { name: "Scrollable member directory" });
  const memberHeader = table.locator('th[aria-sort]');

  await expect(region).toHaveAttribute("tabindex", "0");
  await expect(memberHeader).toHaveAttribute("aria-sort", "ascending");
  const sortButton = table.getByRole("button", { name: "Sort members descending" });
  const sortButtonStyles = await sortButton.evaluate((element) => {
    const styles = getComputedStyle(element);
    return {
      backgroundColor: styles.backgroundColor,
      borderWidth: styles.borderWidth,
      borderRadius: styles.borderRadius,
      hasVisibleBoxShadow: (styles.boxShadow.match(/rgba?\([^)]+\)/g) ?? [])
        .some((color) => !color.endsWith(", 0)")),
    };
  });
  expect(sortButtonStyles).toEqual({
    backgroundColor: "rgba(0, 0, 0, 0)",
    borderWidth: "0px",
    borderRadius: "0px",
    hasVisibleBoxShadow: false,
  });
  await sortButton.click();
  await expect(memberHeader).toHaveAttribute("aria-sort", "descending");

  const memberCheckbox = table.getByRole("checkbox", { name: "Select Camila Torres" });
  const memberRow = memberCheckbox.locator("xpath=ancestor::tr");
  await expect(memberRow).toHaveAttribute("data-state", "selected");
  await memberCheckbox.click();
  await expect(memberRow).not.toHaveAttribute("data-state", "selected");

  const stateSelect = page.getByRole("combobox", { name: "Preview table state" });
  await stateSelect.click();
  await page.getByRole("option", { name: "Error" }).click();
  await expect(table.getByRole("alert")).toContainText("Members could not be loaded");
  await table.getByRole("button", { name: "Try again" }).click();
  await expect(table.getByText("Camila Torres")).toBeVisible();

  await chooseTheme(page, "light");
  await page.setViewportSize({ width: 320, height: 800 });
  await region.scrollIntoViewIfNeeded();
  const mobileSortStyles = await table
    .getByRole("button", { name: "Sort members ascending" })
    .evaluate((element) => {
      const styles = getComputedStyle(element);
      return {
        backgroundColor: styles.backgroundColor,
        borderWidth: styles.borderWidth,
        borderRadius: styles.borderRadius,
      };
    });
  expect(mobileSortStyles).toEqual({
    backgroundColor: "rgba(0, 0, 0, 0)",
    borderWidth: "0px",
    borderRadius: "0px",
  });
  const overflow = await region.evaluate((element) => ({
    client: element.clientWidth,
    scroll: element.scrollWidth,
  }));
  expect(overflow.scroll).toBeGreaterThan(overflow.client);
});

test("composes data-table controls without restyling sortable headers", async ({ page }) => {
  await openCategory(page, "data-display", "Data display");
  const specimen = page.locator("#data-table");
  const table = specimen.getByRole("table", { name: "Member results" });
  const sortButton = table.getByRole("button", {
    name: "Change member sorting",
  });

  await expect(sortButton).toHaveAttribute("data-direction", "none");
  expect(
    await sortButton.evaluate((element) => {
      const styles = getComputedStyle(element);
      return {
        backgroundColor: styles.backgroundColor,
        borderWidth: styles.borderWidth,
        borderRadius: styles.borderRadius,
      };
    }),
  ).toEqual({
    backgroundColor: "rgba(0, 0, 0, 0)",
    borderWidth: "0px",
    borderRadius: "0px",
  });

  await sortButton.click();
  await expect(table.locator('th[aria-sort="ascending"]')).toBeVisible();

  const search = specimen.getByRole("textbox", { name: "Search members" });
  await search.fill("Mobility");
  await expect(table.getByText("Mateo Ruiz")).toBeVisible();
  await expect(table.getByText("Camila Torres")).toHaveCount(0);
  await search.fill("");

  await table.getByRole("checkbox", { name: "Select Camila Torres" }).click();
  // Scoped to the example: the entry header has its own status for the copy action.
  await expect(specimen.locator(".component-demo").getByRole("status")).toContainText("1 member selected");
  await expect(specimen.getByRole("button", { name: "Assign plan" })).toBeVisible();

  await specimen.getByRole("button", { name: "Columns" }).click();
  await page.getByRole("menuitemcheckbox", { name: "Plan" }).click();
  await expect(table.getByRole("columnheader", { name: "Plan" })).toHaveCount(0);
  await page.keyboard.press("Escape");

  await specimen.getByRole("button", { name: "Next page" }).click();
  await expect(specimen.getByText("Page 2 of 2")).toBeVisible();
});

test("keeps avatar identity and presence explicit without a profile image", async ({ page }) => {
  await openCategory(page, "data-display", "Data display");
  const specimen = page.locator("#avatar");
  const profile = specimen.locator(
    '[data-slot="avatar"][aria-label="Camila Torres"]',
  ).first();
  const team = specimen.getByRole("group", {
    name: "Assigned coaching team",
  });

  await expect(profile).toHaveAttribute("role", "group");
  await expect(profile.locator('[data-slot="avatar-image"]')).toHaveCount(0);
  await expect(profile.locator('[data-slot="avatar-fallback"]')).toHaveText("CT");
  await expect(
    specimen.getByText("No profile image · initials remain available"),
  ).toBeVisible();
  const online = profile.getByRole("img", { name: "Camila is online" });
  await expect(online).toHaveAttribute("data-status", "online");
  await expect(online.locator("svg")).toHaveClass(/lucide-check/);

  await expect(team.getByRole("group", { name: "Mateo Ruiz" })).toBeVisible();
  await expect(team.getByRole("img", { name: "Mateo is away" }).locator("svg"))
    .toHaveClass(/lucide-clock/);
  await expect(team.getByText("2 more assigned coaches")).toHaveClass("sr-only");

  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await expect(online).toHaveCSS("forced-color-adjust", "none");
});

test("draws charts whose every value is also text and within reach of the keyboard", async ({
  page,
}) => {
  await openCategory(page, "data-display", "Data display");
  const specimen = page.locator("#chart");
  const adherence = specimen.getByRole("figure", { name: "Adherence by week" });
  const clients = specimen.getByRole("figure", {
    name: "Clients joining and leaving by month",
  });

  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const theme of ["dark", "light"] as const) {
    await page.getByRole("button", { name: theme, exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("data-afo-theme", theme);
    const results = await new AxeBuilder({ page })
      .include("#chart")
      .include("#bar-list")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  }

  // The table says what the plot draws, the week with nothing planned included.
  const weeks = adherence.getByRole("table", { name: "Adherence by week" }).locator("tbody tr");
  await expect(weeks).toHaveCount(8);
  await expect(weeks.first()).toHaveText(/Week of 21 Sep\s*62% \(23 of 37 sessions\)/);
  await expect(weeks.nth(3)).toHaveText(/Week of 12 Oct\s*Nothing was planned/);

  // That week is a gap in the line, never a point at zero.
  await expect(adherence.locator(".recharts-area-dot")).toHaveCount(7);
  await expect(adherence.locator('[data-slot="chart-legend"]')).toHaveCount(0);

  // Two series are named in a legend and wear the two chart colours in order.
  await expect(
    clients.locator('[data-slot="chart-legend"]').getByRole("listitem"),
  ).toHaveText(["Joined", "Left"]);
  const fills = await clients
    .locator(".recharts-bar-rectangle path")
    .evaluateAll((marks) => [...new Set(marks.map((mark) => mark.getAttribute("fill")))]);
  expect(fills).toEqual(["var(--chart-1)", "var(--chart-2)"]);

  // The arrow keys read each position out, and the ring sits on the plot.
  await adherence.locator(".recharts-surface").focus();
  await expect(adherence.getByRole("status")).toHaveText(/Week of 21 Sep\s*62%/);
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(adherence.getByRole("status")).toHaveText(
    /Week of 12 Oct\s*Nothing was planned/,
  );
  await expect(adherence.locator('[data-slot="chart-plot"]')).not.toHaveCSS(
    "box-shadow",
    "none",
  );

  // No axis label is cut once the page narrows. The axis sizes itself from its
  // labels as drawn, and this resize passes through a width where the library
  // would measure them scaled down and leave the axis too narrow for them.
  await page.setViewportSize({ width: 320, height: 800 });
  for (const figure of [adherence, clients]) {
    await expect
      .poll(() =>
        figure.locator('[data-slot="chart-plot"]').evaluate((plot) => {
          const surface = plot.querySelector(".recharts-surface")?.getBoundingClientRect();
          const labels = [...plot.querySelectorAll(".recharts-yAxis-tick-labels text")];
          if (!surface || labels.length === 0) return false;
          return labels.every((label) => {
            const box = label.getBoundingClientRect();
            return box.left >= surface.left - 0.5 && box.right <= surface.right + 0.5;
          });
        }),
      )
      .toBe(true);
  }

  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  expect(
    await clients.evaluate((figure) => {
      const style = getComputedStyle(figure);
      return [
        style.getPropertyValue("--chart-1").trim(),
        style.getPropertyValue("--chart-2").trim(),
      ];
    }),
  ).toEqual(["CanvasText", "GrayText"]);
});

/*
 * The table a chart carries is hidden from sight, never from the page: it is a
 * box like any other. A table ignores a width under its content's, so hiding
 * the table itself left a box as wide as its longest row hanging past the edge
 * of a phone, kept from scrolling the page only where an ancestor clipped it.
 */
test("keeps the table a chart carries inside a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await openCategory(page, "data-display", "Data display");
  const tables = page.locator('#chart [data-slot="chart-table"]');
  await expect(tables).not.toHaveCount(0);

  const past = await tables.evaluateAll((found) => {
    const edge = document.documentElement.clientWidth;
    return found
      .flatMap((table) => [table, ...table.querySelectorAll("*")])
      .map((element) => Math.round(element.getBoundingClientRect().right) - edge)
      .filter((over) => over > 0);
  });
  expect(past).toEqual([]);

  // Hidden, not removed: every row is still there to be read.
  const weeks = page.getByRole("table", { name: "Adherence by week" }).locator("tbody tr");
  await expect(weeks).toHaveCount(8);
  await expect(weeks.first()).toHaveText(/Week of 21 Sep\s*62% \(23 of 37 sessions\)/);
});

test("ranks named things as bars that say nothing the text does not", async ({ page }) => {
  await openCategory(page, "data-display", "Data display");
  const list = page.locator("#bar-list").getByRole("list", { name: "Clients per coach" });
  const rows = list.getByRole("listitem");

  await expect(rows).toHaveCount(5);
  await expect(rows.first()).toHaveText("Laura Gómez14");
  await expect(rows.last()).toHaveText("Sofía Peña0");
  await expect(list.locator('[data-slot="bar-list-track"]').first()).toHaveAttribute(
    "aria-hidden",
    "true",
  );

  // One scale: the largest fills its row, the rest follow, a zero draws nothing.
  const widths = await list
    .locator('[data-slot="bar-list-bar"]')
    .evaluateAll((bars) => bars.map((bar) => bar.getBoundingClientRect().width));
  const full = await list
    .locator('[data-slot="bar-list-track"]')
    .first()
    .evaluate((track) => track.getBoundingClientRect().width);
  expect(widths[0]).toBeCloseTo(full, 0);
  expect(widths[1]).toBeCloseTo((full * 11) / 14, 0);
  expect(widths[4]).toBe(0);

  // A long name wraps inside its row instead of pushing the figure out.
  await page.setViewportSize({ width: 320, height: 800 });
  const long = rows.filter({ hasText: "Bartholomew Featherstonehaugh" });
  const row = await long.boundingBox();
  const figure = await long.locator('[data-slot="bar-list-value"]').boundingBox();
  expect(row).not.toBeNull();
  expect(figure).not.toBeNull();
  expect(figure!.x + figure!.width).toBeLessThanOrEqual(row!.x + row!.width + 0.5);

  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await expect(list.locator('[data-slot="bar-list-bar"]').first()).toHaveCSS(
    "forced-color-adjust",
    "none",
  );
});

test("operates workspace navigation and returns focus from mobile overlays", async ({ page }) => {
  await openCategory(page, "navigation", "Navigation");
  const navigationMenu = page.locator("#navigation-menu");
  const trainingTrigger = navigationMenu.getByRole("button", { name: "Training", exact: true });
  await trainingTrigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("link", { name: /Programs/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trainingTrigger).toBeFocused();

  const organizationTrigger = page.locator("#dropdown-menu").getByRole("button", { name: /Allfit Performance/ });
  await organizationTrigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menuitem", { name: "Overview" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(organizationTrigger).toBeFocused();

  await page.setViewportSize({ width: 320, height: 800 });
  const drawerTrigger = page.getByRole("button", { name: "Open mobile navigation" });
  await drawerTrigger.focus();
  await page.keyboard.press("Enter");
  const drawer = page.getByRole("dialog", { name: "Workspace" });
  await expect(drawer).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(drawerTrigger).toBeFocused();

  await drawerTrigger.click();
  await drawer.getByRole("link", { name: "Overview" }).click();
  await expect(drawer).toBeHidden();
  await expect(page).toHaveURL(/#navigation$/);
});

test("demonstrates the interaction sequence from the keyboard", async ({ page }) => {
  const idle = page.getByRole("tab", { name: /Idle/ });
  const focus = page.getByRole("tab", { name: /Focus/ });
  await idle.focus();
  await page.keyboard.press("ArrowRight");
  await expect(focus).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Keyboard focus is visible")).toBeVisible();
});

test("keeps alert meaning explicit beyond color", async ({ page }) => {
  await openCategory(page, "feedback", "Feedback");
  const specimen = page.locator("#alert");
  const alerts = specimen.locator('[data-slot="alert"]');

  await expect(alerts).toHaveCount(4);
  await expect(
    specimen.getByText("Schedule window changed", { exact: true })
  ).toBeVisible();
  await expect(
    specimen.getByText("Training block published", { exact: true })
  ).toBeVisible();
  await expect(
    specimen.getByText("Class capacity is nearly reached", { exact: true })
  ).toBeVisible();
  await expect(
    specimen.getByText("Member sync stopped", { exact: true })
  ).toBeVisible();

  for (const variant of ["info", "success", "warning", "danger"]) {
    await expect(
      specimen.locator(
        `[data-slot="alert"][data-variant="${variant}"] [data-slot="alert-icon"] svg`
      )
    ).toHaveCount(1);
  }

  const action = specimen.getByRole("button", { name: "Retry sync" });
  await action.focus();
  await expect(action).toBeFocused();
  const actionBox = await action.boundingBox();
  expect(actionBox?.height).toBeGreaterThanOrEqual(44);
  await page.keyboard.press("Enter");
  await expect(action).toBeFocused();
});

test("keeps progress named, textual and still with reduced motion", async ({ page }) => {
  await openCategory(page, "feedback", "Feedback");
  const specimen = page.locator("#progress");
  const published = specimen.getByRole("progressbar", {
    name: "Published sessions",
  });
  const indeterminate = specimen.getByRole("progressbar", {
    name: "Session sync",
  });

  await expect(published).toHaveAttribute("aria-valuenow", "8");
  await expect(published).toHaveAttribute("aria-valuemax", "12");
  await expect(published).toHaveAttribute(
    "aria-valuetext",
    "8 of 12 sessions published",
  );
  await expect(specimen.getByText("8 / 12", { exact: true })).toBeVisible();
  await expect(indeterminate).not.toHaveAttribute("aria-valuenow");
  await expect(indeterminate).toHaveAttribute("data-indeterminate");
  await expect(specimen.getByText("In progress", { exact: true })).toBeVisible();

  await specimen.getByRole("button", { name: "Publish next session" }).click();
  await expect(published).toHaveAttribute("aria-valuenow", "9");
  await expect(specimen.getByText("9 / 12", { exact: true })).toBeVisible();

  await page.emulateMedia({ reducedMotion: "reduce" });
  const indicator = indeterminate.locator('[data-slot="progress-indicator"]');
  await expect(indicator).toHaveCSS("animation-name", "none");
});

test("announces toast feedback without stealing focus", async ({ page }) => {
  await openCategory(page, "feedback", "Feedback");
  const trigger = page.getByRole("button", { name: "Show success" });
  await trigger.focus();
  await page.keyboard.press("Enter");

  await expect(page.getByText("Session saved")).toBeVisible();
  await expect(trigger).toBeFocused();
});

test("keeps touch targets and focus treatment at the minimum contract", async ({ page }) => {
  await openCategory(page, "actions", "Actions");
  for (const [name, locator] of [
    ["primary button", page.getByRole("button", { name: "Start session" })],
    ["icon button", page.getByRole("button", { name: "Add movement" })],
  ] as const) {
    const box = await locator.boundingBox();
    expect(box?.width, `${name} width`).toBeGreaterThanOrEqual(44);
    expect(box?.height, `${name} height`).toBeGreaterThanOrEqual(44);
  }

  // A button rests on its control shadow, so "a shadow is set" proves nothing:
  // focus has to draw the shared ring. The bare ghost button carries none at
  // rest, and lost the ring the same way.
  const ring = await page.evaluate(() => {
    const probe = document.createElement("span");
    probe.style.boxShadow = "0 0 0 2px var(--afo-color-neutral-chalk), 0 0 0 4px var(--afo-color-ink-void)";
    document.body.append(probe);
    const value = getComputedStyle(probe).boxShadow;
    probe.remove();
    return value;
  });
  for (const name of ["Start session", "Dismiss"]) {
    const button = page.getByRole("button", { name });
    const shadow = () => button.evaluate((element) => getComputedStyle(element).boxShadow);
    const resting = await shadow();
    await button.focus();
    expect(await button.evaluate((element) => element.matches(":focus-visible"))).toBe(true);
    // The shadow transitions, so the ring is read once it has arrived.
    await expect.poll(shadow, { message: `keyboard focus draws no ring on ${name}` }).toBe(ring);
    expect(ring).not.toBe(resting);
  }

  await openCategory(page, "selection", "Selection");
  for (const [name, locator] of [
    ["checkbox", page.getByRole("checkbox", { name: "Share training history with this coach" })],
    ["switch", page.getByRole("switch", { name: "Live progress sharing" })],
    ["toggle group item", page.locator("#toggle-group").getByRole("button", { name: "ES" })],
  ] as const) {
    const box = await locator.boundingBox();
    expect(box?.width, `${name} width`).toBeGreaterThanOrEqual(44);
    expect(box?.height, `${name} height`).toBeGreaterThanOrEqual(44);
  }

  await openCategory(page, "navigation", "Navigation");
  for (const [name, locator] of [
    ["navigation trigger", page.locator("#navigation-menu").getByRole("button", { name: "Training", exact: true })],
    ["workspace action", page.locator("#workspace-shell").getByRole("button", { name: /Overview/ })],
  ] as const) {
    const box = await locator.boundingBox();
    expect(box?.width, `${name} width`).toBeGreaterThanOrEqual(44);
    expect(box?.height, `${name} height`).toBeGreaterThanOrEqual(44);
  }

  await openCategory(page, "data-display", "Data display");
  const tableCheckbox = page.getByRole("table", { name: "Members" }).getByRole("checkbox", { name: "Select Camila Torres" });
  const tableCheckboxBox = await tableCheckbox.boundingBox();
  expect(tableCheckboxBox?.width, "table checkbox width").toBeGreaterThanOrEqual(44);
  expect(tableCheckboxBox?.height, "table checkbox height").toBeGreaterThanOrEqual(44);
});

test("does not overflow at 320 px or with long text", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/components");
  const dimensions = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  await page.goto("/components/actions");
  await expect(page.getByRole("button", { name: "Large action with long text" })).toBeVisible();

  await page.goto("/components/navigation");
  for (const name of ["Go to previous page", "Go to next page"]) {
    const box = await page.getByRole("link", { name }).boundingBox();
    expect(box?.width, `${name} width`).toBeGreaterThanOrEqual(44);
    expect(box?.height, `${name} height`).toBeGreaterThanOrEqual(44);
  }
});

test("provides responsive navigation for components and foundations", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/components");
  const mobileHeader = page.locator(".site-mobile-header");
  const menuTrigger = mobileHeader.locator('[data-sidebar="trigger"]');
  const brand = mobileHeader.getByRole("link", { name: "Allfit One Design System home" });
  await expect(menuTrigger).toHaveAccessibleName("Open design system navigation");
  await expect(menuTrigger.locator("svg")).toHaveClass(/lucide-menu/);
  await expect(mobileHeader.locator(".theme-toggle")).toHaveCount(0);

  const menuBox = await menuTrigger.boundingBox();
  const brandBox = await brand.boundingBox();
  expect(menuBox?.x).toBeLessThan(brandBox?.x ?? 0);

  await menuTrigger.click();
  await expect(menuTrigger).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("link", { name: "Overlays", exact: true }).click();
  await expect(page).toHaveURL(/\/components\/overlays$/);
  await expect(menuTrigger).toHaveAttribute("aria-expanded", "false");

  await page.goto("/foundations/brand");
  await page.getByRole("button", { name: "Open design system navigation" }).click();
  await page.getByRole("link", { name: "Typography", exact: true }).click();
  await expect(page).toHaveURL(/\/foundations\/typography$/);
});

test("keeps the design system sidebar free of decorative separators", async ({ page }) => {
  await expect(page.locator('[data-sidebar="sidebar"] [data-slot="sidebar-separator"]')).toHaveCount(0);
});

test("keeps the theme switch in the page footer and out of the sidebar", async ({ page }) => {
  for (const [width, height] of [[1440, 900], [320, 800]] as const) {
    await page.setViewportSize({ width, height });
    await page.goto("/foundations/color");
    await expect(page.locator(".theme-toggle")).toHaveCount(1);
    await expect(page.locator(".site-sidebar .theme-toggle")).toHaveCount(0);

    const themeSwitch = page.locator(".site-footer").getByRole("group", { name: "Preview theme" });
    for (const theme of ["light", "dark"] as const) {
      const option = themeSwitch.getByRole("button", { name: theme, exact: true });
      await option.click();
      await expect(option).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator("html")).toHaveAttribute("data-afo-theme", theme);
      const box = await option.boundingBox();
      expect(box?.height, `${theme} at ${width} px`).toBeGreaterThanOrEqual(44);
    }

    // The footer keeps its three parts apart and inside the page at both widths.
    const layout = await page.locator(".site-footer").evaluate((footer) => {
      const boxes = [...footer.querySelectorAll("p, .theme-toggle, .site-footer__top")].map((part) =>
        part.getBoundingClientRect(),
      );
      const overlaps = boxes.some((first, index) =>
        boxes.slice(index + 1).some(
          (second) =>
            first.left < second.right &&
            second.left < first.right &&
            first.top < second.bottom &&
            second.top < first.bottom,
        ),
      );
      return {
        overlaps,
        outside: boxes.some((box) => box.left < 0 || box.right > document.documentElement.clientWidth),
      };
    });
    expect(layout, `footer at ${width} px`).toEqual({ overlaps: false, outside: false });
  }
});

test("offers the back-to-top action in the footer without covering content", async ({ page }) => {
  for (const route of ["/components", "/foundations/color"]) {
    await page.goto(route);
    const action = page.locator('.site-footer [data-slot="back-to-top"]');

    await expect(action).toHaveAttribute("href", "#top");
    await expect(action).toHaveAccessibleName("Back to top");
    // In the flow of the page: a floating control used to sit on top of the last rows.
    expect(await action.evaluate((element) => getComputedStyle(element).position)).toBe("static");

    await action.scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    const box = await action.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(44);
    expect(box?.height).toBeGreaterThanOrEqual(44);

    await action.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  }
});

test("keeps typography descenders clear of scale dividers", async ({ page }) => {
  await page.goto("/foundations/typography");
  const clearances = await page.locator(".type-scale__sample").evaluateAll((samples) =>
    samples.map((sample) => {
      const row = sample.closest("tr");
      if (!row) return 0;

      return row.getBoundingClientRect().bottom - sample.getBoundingClientRect().bottom;
    }),
  );

  expect(clearances.length).toBeGreaterThan(0);
  expect(Math.min(...clearances)).toBeGreaterThanOrEqual(8);
});

test("composes the overview samples from canonical public components in both themes", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  for (const theme of ["dark", "light"] as const) {
    const sample = page.locator(`.product-sample__surface[data-afo-theme="${theme}"]`);
    await expect(sample.locator("[data-slot=card]")).toHaveCount(1);
    await expect(sample.locator("[data-slot=stat-strip-item]:visible")).toHaveCount(3);
    await expect(sample.locator("[data-slot=badge]")).toHaveCount(1);
    await expect(sample.locator("[data-slot=button]")).toHaveCount(2);
  }

  // Each sample keeps its own theme whatever the guide is set to.
  const surfaces = async () =>
    page.locator(".product-sample__surface").evaluateAll((elements) =>
      elements.map((element) => getComputedStyle(element).backgroundColor),
    );
  await chooseTheme(page, "dark");
  const onDark = await surfaces();
  expect(onDark[0]).not.toBe(onDark[1]);
  await chooseTheme(page, "light");
  await expect(page.locator("html")).toHaveAttribute("data-afo-theme", "light");
  expect(await surfaces()).toEqual(onDark);

  // The strip answers to the width of its card, not of the screen: beside the
  // sidebar a card is as narrow as on a phone. A narrow card shows two figures,
  // and every value and label keeps room to spare, so a platform whose glyphs
  // run a little wider still fits them on one line.
  for (const [width, visibleStats] of [
    [320, 2],
    [375, 2],
    [390, 2],
    [430, 2],
    [480, 3],
    [768, 3],
    [1110, 2],
    [1440, 3],
  ] as const) {
    await page.setViewportSize({ width, height: 800 });
    await expect(
      page.locator('.product-sample__surface[data-afo-theme="dark"] [data-slot=stat-strip-item]:visible'),
    ).toHaveCount(visibleStats);
    const tight = await page.locator(".product-sample [data-slot=stat-strip-item] > div").evaluateAll((cells) =>
      cells
        .filter((cell) => cell.getClientRects().length > 0)
        .map((cell) => {
          const range = document.createRange();
          range.selectNodeContents(cell);
          const style = getComputedStyle(cell);
          const room = cell.clientWidth - Number.parseFloat(style.paddingLeft) - Number.parseFloat(style.paddingRight);
          return {
            text: cell.textContent,
            spare: Math.floor(room - range.getBoundingClientRect().width),
            wrapped: cell.getBoundingClientRect().height > Number.parseFloat(style.fontSize) * 2,
          };
        })
        .filter((cell) => cell.spare < 8 || cell.wrapped),
    );
    expect(tight, `stat strip at ${width} px`).toEqual([]);
  }
});

test("keeps the Ink & Signal signature stable in both themes", async ({ page }) => {
  await openCategory(page, "signature", "Signature");
  const accent = page.locator('[data-slot="accent-block"]').first();
  const pulse = page.locator('[data-slot="pulse-mark"]').first();

  await expect(accent).toBeVisible();
  await expect(pulse).toBeVisible();
  const darkSignal = await accent.evaluate((element) => getComputedStyle(element).backgroundImage);
  await chooseTheme(page, "light");
  const lightSignal = await accent.evaluate((element) => getComputedStyle(element).backgroundImage);
  expect(lightSignal).toBe(darkSignal);
});

test("tells the assistant's states apart by their drawing, in both themes", async ({ page }) => {
  await openCategory(page, "signature", "Signature");
  const marks = page.locator("#assistant-mark");
  const mark = (name: string) => marks.getByRole("img", { name, exact: true });
  const arc = (name: string) => mark(name).locator('[data-slot="assistant-mark-arc"]');

  // A state is a different shape, so it still reads without telling the colours apart.
  expect(await arc("Assistant at rest").evaluate((element) => element.tagName)).toBe("path");
  await expect(arc("Assistant at rest")).toHaveAttribute("opacity", "0.55");
  await expect(arc("Assistant thinking")).toHaveAttribute("stroke-dasharray", "2 12");
  await expect(mark("Assistant proposing").locator('[data-slot="assistant-mark-disc"]')).toHaveCount(1);
  expect(await arc("Assistant alert").evaluate((element) => element.tagName)).toBe("circle");

  const ink = () => mark("Assistant").evaluate((element) => getComputedStyle(element).color);
  const ground = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(await ink()).not.toBe(await ground());
  await chooseTheme(page, "light");
  expect(await ink()).not.toBe(await ground());

  // A card is known by its mark and its label, and holds the answers it was given.
  const card = page.locator('#assistant-card [data-slot="assistant-card"]').first();
  await expect(card.locator('[data-slot="assistant-mark"]')).toHaveAttribute("data-state", "proposing");
  await expect(card.locator('[data-slot="assistant-card-label"]')).toHaveText("Spot · Propuesta");
  await expect(card.getByRole("button")).toHaveCount(4);

  const travelling = () =>
    arc("Assistant thinking").evaluate((element) => getComputedStyle(element).animationName);
  expect(await travelling()).toBe("afo-assistant-thinking");
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await travelling()).toBe("none");
});

test("renders the brand entrance as a static final frame for reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/foundations/motion?motion=reduced");
  await expect(page.getByRole("heading", { level: 1, name: "Motion" })).toBeVisible();

  const brandLockup = page.locator('[data-slot="animated-brand-lockup"]');
  await expect(brandLockup).toHaveAttribute("data-motion-reduced", "true");
  await expect(brandLockup).toHaveAccessibleName("Allfit One");
  await page.getByRole("button", { name: "Replay entrance" }).click();
  await expect(brandLockup).toHaveAttribute("data-motion-reduced", "true");
});

test("honors reduced motion and forced color focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openCategory(page, "feedback", "Feedback");
  const spinner = page.getByRole("status", { name: "Loading" }).first();
  expect(await spinner.evaluate((element) => getComputedStyle(element).animationDuration)).toBe("0s");

  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await openCategory(page, "actions", "Actions");
  const action = page.getByRole("button", { name: "Start session" });
  await action.focus();
  expect(await action.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe("none");

  await openCategory(page, "selection", "Selection");
  const pressedToggle = page.locator("#toggle-group").getByRole("button", { name: "ES", exact: true });
  await expect(pressedToggle).toHaveAttribute("aria-pressed", "true");
  expect(await pressedToggle.evaluate((element) => getComputedStyle(element).forcedColorAdjust)).toBe("none");
});

test("shows code field focus on the active box, never as a ring around the row", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openCategory(page, "forms", "Forms");
  const field = page.locator("#code-field").locator('[data-slot="code-field"]').first();
  const input = field.getByRole("textbox", { name: "Verification code", exact: true });
  const boxes = field.locator('[data-slot="code-field-box"]');

  await input.focus();
  await expect(input).toBeFocused();
  // The input is invisible and covers the row: a ring on it frames all six boxes.
  await expect(input).toHaveCSS("box-shadow", "none");

  // "4829" fills four boxes, so the fifth receives the next digit and the sixth is idle.
  await expect(boxes.nth(4)).toHaveAttribute("data-active", "true");
  const border = (index: number) =>
    boxes.nth(index).evaluate((element) => getComputedStyle(element).borderColor);
  expect(await border(4)).not.toBe(await border(5));

  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await input.focus();
  expect(await input.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe("none");
});

test("tells the browser which surface to draw its own parts for", async ({ page }) => {
  const scheme = (selector: string) =>
    page.locator(selector).first().evaluate((element) => getComputedStyle(element).colorScheme);

  await chooseTheme(page, "dark");
  expect(await scheme("html")).toBe("dark");
  await chooseTheme(page, "light");
  expect(await scheme("html")).toBe("light");

  // A section with its own theme does not take the page's.
  await page.goto("/patterns/site-shell");
  expect(await scheme('section[data-afo-theme="dark"]')).toBe("dark");
  expect(await scheme('body [data-afo-theme="light"]')).toBe("light");
});

test("keeps a field's look when the browser fills it in", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "The filled-in state is forced through the Chrome protocol.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openCategory(page, "forms", "Forms");
  const protocol = await page.context().newCDPSession(page);
  await protocol.send("DOM.enable");
  await protocol.send("CSS.enable");

  async function fillIn(selector: string) {
    const { root } = await protocol.send("DOM.getDocument");
    const { nodeId } = await protocol.send("DOM.querySelector", { nodeId: root.nodeId, selector });
    await protocol.send("CSS.forcePseudoState", {
      nodeId,
      forcedPseudoClasses: ["autofill", "-webkit-autofill"],
    });
    const field = page.locator(selector).first();
    await expect.poll(() => field.evaluate((element) => element.matches(":autofill"))).toBe(true);
    return field;
  }

  for (const theme of ["dark", "light"] as const) {
    await chooseTheme(page, theme);
    const plain = await page.locator("#standalone-label").evaluate((element) => {
      const style = getComputedStyle(element);
      return { surface: style.backgroundColor, text: style.color };
    });

    const filled = await fillIn("#member-email");
    await expect(filled).toHaveCSS("-webkit-text-fill-color", plain.text);
    // The browser's own fill is still there, under a shadow of the field's surface.
    await expect
      .poll(() => filled.evaluate((element) => getComputedStyle(element).boxShadow), { message: theme })
      .toContain(`${plain.surface} 0px 0px 0px 1`);
  }

  // Focus keeps the ring every other field has, on top of that surface.
  const focused = page.locator("#member-email");
  await focused.focus();
  await expect(focused).toHaveCSS("box-shadow", /inset.*0px 0px 0px 2px.*0px 0px 0px 4px/);

  const code = await fillIn('#code-field [data-slot="code-field-input"]');
  await expect(code).toHaveCSS("opacity", "0");
});

test("empties a search from its own button and from the keyboard", async ({ page }) => {
  await openCategory(page, "forms", "Forms");
  const specimen = page.locator("#search-field");
  const input = specimen.getByRole("searchbox", { name: "Search members" });
  const clear = specimen.getByRole("button", { name: "Clear search" });

  await expect(input).toHaveValue("Camila");
  const target = await clear.boundingBox();
  expect(target?.width).toBeGreaterThanOrEqual(44);
  expect(target?.height).toBeGreaterThanOrEqual(44);
  const field = await input.boundingBox();
  expect(target!.x + target!.width).toBeLessThanOrEqual(field!.x + field!.width + 0.5);

  await clear.click();
  await expect(input).toHaveValue("");
  await expect(input).toBeFocused();
  await expect(clear).toHaveCount(0);

  await input.fill("Laura");
  await page.keyboard.press("Tab");
  await expect(clear).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(input).toHaveValue("");
  await expect(input).toBeFocused();
});

test("grows a long text box with its text instead of offering a resize corner", async ({ page }) => {
  await openCategory(page, "forms", "Forms");
  const box = page.locator("#textarea").getByRole("textbox", { name: "Coach notes" });
  await expect(box).toHaveCSS("resize", "none");

  const resting = await box.boundingBox();
  await box.fill(Array.from({ length: 12 }, (_, line) => `Line ${line + 1}`).join("\n"));
  await expect
    .poll(async () => (await box.boundingBox())!.height)
    .toBeGreaterThan(resting!.height);
  expect(await box.evaluate((node) => node.scrollHeight - node.clientHeight)).toBeLessThanOrEqual(1);

  await box.fill("");
  await expect.poll(async () => (await box.boundingBox())!.height).toBe(resting!.height);
});

test("keeps links, chips and page strips legible in both themes and on a phone", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openCategory(page, "data-display", "Data display");

  for (const theme of ["dark", "light"] as const) {
    await page.getByRole("button", { name: theme, exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("data-afo-theme", theme);
    const results = await new AxeBuilder({ page })
      .include("#text")
      .include("#text-link")
      .include("#quote")
      .include("#person-chip")
      .include("#mini-bars")
      .include("#icon-tile")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  }

  // A name that opens a page keeps the ink and weight of the text around it.
  const name = page.locator("#text-link").getByRole("link", { name: "Laura Gómez" });
  await expect(name).toHaveCSS("font-weight", "600");
  await expect(name).toHaveCSS("text-decoration-line", "underline");
  expect(await name.evaluate((link) => getComputedStyle(link).color)).toBe(
    await name.evaluate((link) => getComputedStyle(link.parentElement!).color),
  );
  const alone = page.locator("#text-link").getByRole("link", { name: "See the certificate" });
  expect((await alone.boundingBox())!.height).toBeGreaterThanOrEqual(44);

  // The title opens the whole card, and the card is what wears the ring.
  const card = page.locator('#text-link [data-slot="card"]');
  const title = card.getByRole("link", { name: "Push day" });
  await card.scrollIntoViewIfNeeded();
  const area = (await card.boundingBox())!;
  expect(
    await page.evaluate(
      ([x, y]) => document.elementFromPoint(x!, y!)?.textContent,
      [area.x + area.width - 12, area.y + area.height - 12],
    ),
  ).toBe("Push day");
  await alone.focus();
  await page.keyboard.press("Tab");
  await expect(title).toBeFocused();
  await expect(card).toHaveCSS("box-shadow", /0px 0px 0px 2px.*0px 0px 0px 4px/);
  await expect(title).toHaveCSS("box-shadow", "none");

  // The last bar is now; a missing period is fainter than any measured one.
  const bars = page.locator('#mini-bars [data-slot="mini-bars-bar"]');
  await expect(bars.last()).toHaveCSS("opacity", "1");
  await expect(bars.first()).toHaveCSS("opacity", "0.35");
  await expect(bars.nth(2)).toHaveCSS("opacity", "0.15");

  await page.setViewportSize({ width: 320, height: 800 });
  for (const chip of await page.locator('#person-chip [data-slot^="person-chip"]').all()) {
    const box = await chip.boundingBox();
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);
  }

  await openCategory(page, "navigation", "Navigation");
  const strip = page.getByRole("navigation", { name: "Pages of Laura Gómez" });
  const open = strip.getByRole("link", { name: "Sessions" });
  await expect(open).toHaveAttribute("aria-current", "page");
  const rail = (link: Element) => getComputedStyle(link, "::after").opacity;
  expect(await open.evaluate(rail)).toBe("1");
  expect(await strip.getByRole("link", { name: "Card" }).evaluate(rail)).toBe("0");
  // Six pages do not fit on one row at this width: they wrap, and none is cut.
  expect((await strip.boundingBox())!.height).toBeGreaterThan(88);
  expect(await strip.evaluate((node) => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(0);
  const results = await new AxeBuilder({ page })
    .include("#nav-tabs")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("matches the approved component index and category composition", async ({ page }) => {
  test.skip(process.platform !== "win32", "Visual baselines are canonical on Windows.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await chooseTheme(page, "dark");
  await verifyExplorerVersion(page);
  await expect(page).toHaveScreenshot(
    "components-index-dark-desktop.png",
    fullPageScreenshotOptions,
  );
  await page.goto("/components/navigation#command");
  await expect(page.locator("#command")).toHaveScreenshot(
    "command-inline-dark-desktop.png",
  );

  await chooseTheme(page, "light");
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/components");
  await expect(page).toHaveScreenshot(
    "components-index-light-mobile.png",
    fullPageScreenshotOptions,
  );
});

test("matches the approved overview and foundation composition", async ({ page }) => {
  test.skip(process.platform !== "win32", "Visual baselines are canonical on Windows.");
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const [route, name] of [["/", "overview"], ["/foundations/color", "foundation-color"]] as const) {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(route);
    await chooseTheme(page, "dark");
    await verifyExplorerVersion(page);
    await expect(page).toHaveScreenshot(`${name}-dark-desktop.png`, fullPageScreenshotOptions);

    await chooseTheme(page, "light");
    await page.setViewportSize({ width: 320, height: 800 });
    await expect(page).toHaveScreenshot(`${name}-light-mobile.png`, fullPageScreenshotOptions);
  }
});

test("matches key overlay states in both themes", async ({ page }) => {
  test.skip(process.platform !== "win32", "Visual baselines are canonical on Windows.");
  await page.setViewportSize({ width: 1440, height: 900 });
  await chooseTheme(page, "dark");
  await openCategory(page, "navigation", "Navigation");
  const commandTrigger = page.locator("#command").getByRole("button", {
    name: /Open commands/,
  });
  await commandTrigger.click();
  await expect(page).toHaveScreenshot("command-dialog-dark-desktop.png", {
    fullPage: false,
  });
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();

  await openCategory(page, "overlays", "Overlays");
  const editMemberTrigger = page.getByRole("button", { name: "Edit member" });
  await editMemberTrigger.scrollIntoViewIfNeeded();
  await editMemberTrigger.click();
  const editMemberDialog = page.getByRole("dialog", { name: "Edit member" });
  await expect(editMemberDialog).toBeVisible();
  await expect(
    editMemberDialog.getByRole("textbox", { name: "Display name" }),
  ).toHaveValue("Alex Morgan");
  await expect(page).toHaveScreenshot("dialog-dark-desktop.png", {
    fullPage: false,
    maxDiffPixels: 10,
  });
  await page.keyboard.press("Escape");

  await chooseTheme(page, "light");
  await page.setViewportSize({ width: 320, height: 800 });
  await openCategory(page, "navigation", "Navigation");
  const mobileCommandTrigger = page.locator("#command").getByRole("button", {
    name: /Open commands/,
  });
  await mobileCommandTrigger.scrollIntoViewIfNeeded();
  await mobileCommandTrigger.click();
  await expect(page).toHaveScreenshot("command-dialog-light-mobile.png", {
    fullPage: false,
  });
  await page.keyboard.press("Escape");

  await openCategory(page, "overlays", "Overlays");
  await page.getByRole("button", { name: "Open filters" }).click();
  await expect(page).toHaveScreenshot("sheet-light-mobile.png", { fullPage: false });
});

/**
 * Three defects whose fixes the visual baselines cannot see: a badge border is
 * roughly 200 of 2.4 million pixels, which clears `maxDiffPixelRatio` on its
 * own, and the collapsed sidebar is not composed anywhere in the Explorer.
 * Asserted here so a regression fails rather than passing quietly.
 */
test("keeps the outline badge, the setup steps and their labels honest", async ({
  page,
}) => {
  await openCategory(page, "navigation", "Navigation");

  const setup = page.locator("#setup-shell");
  const steps = setup.locator('[data-slot="setup-progress-step"]');
  await expect(steps).toHaveCount(3);

  // `last:flex-none` is deliberately not asserted here. It answers dead space
  // after the final label in a wide container; the Explorer's progress list is
  // narrower than its own content, so every step is squeezed and the defect
  // cannot be reproduced on this page at any viewport.

  // Below 640px the connectors are hidden and three steps split the width; a
  // truncated label loses the word rather than a line.
  await page.setViewportSize({ width: 390, height: 844 });
  const label = steps.first().locator("span").last();
  expect(
    await label.evaluate((element) => getComputedStyle(element).textOverflow),
    "the label wraps on a phone rather than truncating",
  ).toBe("clip");

  // The index counts each category with an outline badge. The base sets
  // `border border-transparent`, so the variant colouring nothing left it as
  // text in an invisible pill.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/components");
  const outlined = page.getByText(/^\d+ components$/).first();
  await expect(outlined).toBeVisible();
  const border = await outlined.evaluate(
    (element) => getComputedStyle(element).borderTopColor,
  );
  expect(border, "an outline badge draws an outline").not.toBe("rgba(0, 0, 0, 0)");
})

/**
 * A select pinned to its trigger's width cannot display its own options. At
 * 272px Studio's sidebar gave the popup 166px, where no real organization name
 * fits, and shortening the labels helps a short name and cannot help a long
 * one. The trigger's width is the floor now; `--available-width` is the ceiling.
 */
test("lets the select popup outgrow its trigger", async ({ page }) => {
  await openCategory(page, "selection", "Selection");

  const select = page.getByRole("combobox", { name: "Program" });
  // The example's field is as wide as a form column, which fits the long name
  // below. A compact trigger, as in a filter bar, is where the popup must grow.
  await select.evaluate((element) => {
    (element as HTMLElement).style.width = "14rem";
  });
  const triggerWidth = Math.round((await select.boundingBox())!.width);
  expect(triggerWidth).toBeLessThan(260);

  await select.focus();
  await page.keyboard.press("Enter");
  const popup = page.locator('[data-slot="select-content"]');
  await expect(popup).toBeVisible();

  expect(
    Math.round((await popup.boundingBox())!.width),
    "the popup is at least as wide as the trigger",
  ).toBeGreaterThanOrEqual(triggerWidth);

  // A name the width of a real organization's, injected so the Explorer does
  // not have to carry one just for this.
  await page.evaluate(() => {
    const item = document.querySelector('[data-slot="select-item"]');
    if (item) item.textContent = "Centro de Alto Rendimiento Metropolitano Norte";
  });

  await expect
    .poll(
      async () => Math.round((await popup.boundingBox())!.width),
      { message: "the popup grows past its trigger to fit a long option" },
    )
    .toBeGreaterThan(triggerWidth);
});

// The catalogue lists "Long labels" as a behaviour of Tabs, and the sample it
// showed had three short ones, so nothing here ever exercised the claim. A
// horizontal strip used to scroll: a tab off the edge is a section the person
// never learns exists, and Studio shipped exactly that on a phone.
test("wraps a tab strip that does not fit instead of hiding tabs behind a scroll", async ({
  page,
}) => {
  await openCategory(page, "selection", "Selection");
  await page.setViewportSize({ width: 390, height: 844 });
  const list = page.locator('#tabs [data-slot="tabs-list"]');
  await expect(list).toBeVisible();

  const layout = await list.evaluate((element) => {
    element.scrollLeft = element.scrollWidth;
    const hidden = element.scrollLeft;
    element.scrollLeft = 0;
    const box = element.getBoundingClientRect();
    const tabs = [...element.querySelectorAll('[data-slot="tabs-trigger"]')].map((tab) => {
      const rect = tab.getBoundingClientRect();
      return {
        top: Math.round(rect.top),
        left: Math.round(rect.left),
        past: Math.round(rect.right - box.right),
      };
    });
    const tops = [...new Set(tabs.map((tab) => tab.top))].sort((first, second) => first - second);
    return {
      hidden,
      rows: tops.length,
      outside: tabs.filter((tab) => tab.past > 0).length,
      rowStarts: tops.map((top) =>
        Math.min(...tabs.filter((tab) => tab.top === top).map((tab) => tab.left)),
      ),
    };
  });

  expect(layout.hidden, "the strip scrolls, so a tab is out of sight").toBe(0);
  expect(layout.outside, "a tab sits past the edge of the strip").toBe(0);
  expect(layout.rows, "three long labels should share more than one row at 390px").toBeGreaterThan(
    1,
  );
  // A wrapped row reads as the strip continuing, which it does not when a lone
  // tab stretches across the row and centers its label.
  expect(new Set(layout.rowStarts).size, "every row starts at the same edge").toBe(1);
});

// The dialog audit above runs in dark only, which is how a light-theme contrast
// failure survived in a shipped product: muted text on the translucent modal
// surface composites against whatever sits behind it, and lands under AA.
for (const theme of ["light", "dark"] as const) {
  test(`keeps text on a modal surface readable in ${theme}`, async ({ page }) => {
    await openCategory(page, "overlays", "Overlays");
    await page.getByRole("button", { name: theme, exact: true }).click();
    await page.getByRole("button", { name: "Edit member" }).click();
    await expect(page.getByRole("dialog", { name: "Edit member" })).toBeVisible();

    const results = await new AxeBuilder({ page }).include("[role=dialog]").withTags(["wcag2aa"]).analyze();
    const failures = results.violations
      .filter((violation) => violation.id === "color-contrast")
      .flatMap((violation) => violation.nodes)
      .map((node) => {
        const data = (node.any[0]?.data ?? {}) as Record<string, unknown>;
        return `${data.fgColor} on ${data.bgColor} is ${data.contrastRatio}:1, under ${data.expectedContrastRatio}`;
      });

    expect(failures, `contrast inside the dialog in ${theme}`).toEqual([]);
  });
}

// Two dialogs in the same product separated a title from its description by
// different amounts — 10px and 6px — which only became visible once 0.11.0
// removed the user-agent margins that had swamped both. One relationship, one
// value: a confirmation and a form are still the same pairing.
test("spaces a dialog title from its description the same way in both dialogs", async ({ page }) => {
  await openCategory(page, "overlays", "Overlays");

  const gapOf = async (slot: string) =>
    page.locator(`[data-slot="${slot}"]`).evaluate((header) => {
      const title = header.querySelector('[data-slot$="-title"]');
      const description = header.querySelector('[data-slot$="-description"]');
      if (!title || !description) return "title or description missing";
      const gap = Math.round(
        description.getBoundingClientRect().top - title.getBoundingClientRect().bottom,
      );
      return `${gap}px`;
    });

  await page.getByRole("button", { name: "Edit member" }).click();
  await expect(page.getByRole("dialog", { name: "Edit member" })).toBeVisible();
  const dialogGap = await gapOf("dialog-header");
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Remove access" }).click();
  await expect(page.getByRole("alertdialog")).toBeVisible();
  const alertGap = await gapOf("alert-dialog-header");
  await page.keyboard.press("Escape");

  expect({ dialogGap, alertGap }).toEqual({ dialogGap: alertGap, alertGap });
});
