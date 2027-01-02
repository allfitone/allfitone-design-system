# @allfitone/react

## 0.25.0

### Minor Changes

- 33a765c: `IdentityCard` says who a person is: the brand mark with the product's label, her name, one line under it and one thing at the other end of the top line. No picture, figures or chart. It stays dark on either theme, keeps a bank card's proportion, and grows when a long name needs it.

### Patch Changes

- Updated dependencies [33a765c]
  - @allfitone/tokens@0.5.0

## 0.24.0

### Minor Changes

- c984d3c: Pieces that Allfit Studio drew for itself. `TextLink` is a link inside text that keeps its size and, with `tone="inherit"`, its ink and weight, and `TextLinkButton` is the same word when it acts. `NavTabs` is the strip of pages one thing has: it looks like `Tabs` and is made of links. `PersonChip` and `PersonChipMore` name the people a notice is about. `MiniBars` draws the recent shape of a figure beside it, `IconTile` is the square an icon sits on, and `Quote` sets apart words that belong to somebody else. `Text` takes `weight` and `tabular`. With `cover`, a `TextLink` opens the whole `Card` it titles, and `BreadcrumbLink` no longer falls back to the browser's blue.

## 0.23.0

### Minor Changes

- 9d6c27a: Add `SetupScene`, a first day told in a few questions beside the product's own window, and `SpotlightCard`, the one action of a page that has nothing yet. `SetupProgress` gains the `plain` variant, and `ChoiceCard` the `display` variant with `active` and `ChoiceCardGo`.

## 0.22.1

### Patch Changes

- ba0ade2: `Textarea` no longer shows the browser's resize corner. It already grows with its text.

## 0.22.0

### Minor Changes

- bbd16e0: What the browser used to draw now belongs to the theme. `SearchField` is a native search input with its own clear button (`clearLabel` names it), instead of the browser's mark. `styles.css` declares `color-scheme` with each theme, so scrollbars and native parts follow the surface. `Input`, `Textarea` and `CodeField` keep their look when the browser fills them in.

## 0.21.0

### Minor Changes

- c215c0b: The assistant has an identity: `AssistantMark` (a dot over an open arc, in the states rest, thinking, proposing and alert, each a different drawing), `AssistantCard` (the one surface it speaks from: mark and label, what it says, the evidence and the answers) and `AssistantLine` (one sentence beside the mark). The cyan belongs to the whole product, so the assistant is known by its mark and its label.

## 0.20.2

### Patch Changes

- 9aa8164: Buttons show keyboard focus again. Every button shadow lives in the components layer, which outranks the base layer's focus ring, so a focused button looked exactly like a resting one, and ghost and link buttons lost the ring as well. Focused buttons now draw the same chalk-and-ink ring as every other control.

## 0.20.1

### Patch Changes

- 3ea0f59: `CodeField` shows keyboard focus on the box that receives the next digit instead of a ring around the whole row. The invisible input no longer wears the generic focus ring, and the active box now really takes the focus boundary: the old `peer-focus-visible` class never reached it, because the boxes are not the input's siblings. An invalid field keeps its danger boundary, and forced colors keep the input's outline.

## 0.20.0

### Minor Changes

- 9d2fa6c: Adds `CodeField` (`@allfitone/react/components/code-field`), the web counterpart of the React Native component, for a short numeric code such as an email verification.

  - One real input covers boxes drawn beneath it and hidden from assistive technology, so paste, `autocomplete="one-time-code"` and the accessible name work as on any field. `label` is the accessible name and is never drawn.
  - Only digits survive, never more than `length` (6 by default). The input asks for the numeric keyboard.
  - The boxes wear the `Input` surface, boundary and radius. A filled box takes the accent boundary, the box that receives the next digit takes the focus boundary while the field has keyboard focus, and `error` marks every box and ties its message to the input. An empty `error` marks without a message.

### Patch Changes

- Updated dependencies [b4ab818]
  - @allfitone/icons@0.7.0

## 0.19.0

### Minor Changes

- d726127: Add the `@allfitone/react/third-party` entry point with `GoogleGlyph`, Google's official full-colour "G" for a "Continue with Google" button. Its geometry and colours come unchanged from Google's sign-in asset bundle, it is decorative by default inside a named button, and every instance gets its own mask, clip and filter ids.

## 0.18.2

### Patch Changes

- Updated dependencies [141d0a4]
  - @allfitone/icons@0.6.0

## 0.18.1

### Patch Changes

- faffb72: Two borders that only showed on a dark page: a link styled as a button now shows what its variant and size declare, and the sidebar's edge has a colour of its own.

  `buttonVariants()` returned two classes for one property wherever a variant or a size changed what the base said: the border colour, the shadow, the lift, the minimum height and the icon size. `<Button>` merges its classes, so it was never affected. An anchor or a framework `Link` takes the list as it comes, and there the stylesheet's order chose the winner:

  - `outline` and `secondary` links were drawn with a transparent border. On the light theme the shadow still read as a pill; on the dark theme the link read as plain text. `destructive` lost its border the same way.
  - An icon inside a `sm`, `xs`, `icon-xs`, `icon-sm` or `icon-lg` link took the default 16 px instead of the size its button takes.
  - `ghost` and `link` links picked up the control shadow while pressed.

  No variant or size restates the base any more, so the list reads the same merged or not. `<Button>` renders exactly as before.

  `Sidebar` drew its edge with a border width and no colour. The published stylesheet carries no Preflight, so the edge took the text colour: near-white on a dark sidebar, which nobody saw beside a light page and which is a bright line beside a dark one. It is `--sidebar-border` now, on both sides.

## 0.18.0

### Minor Changes

- fe028f8: Gives the web library the base its screens were missing: a text component, a button that keeps its own size, panels drawn by a hairline, and a light theme with an action that can be read.

  - `Text`: every line of copy from a `role` and a `size`, as on React Native. `as` picks the element; `color`, `align`, `uppercase` and `tracking` cover the rest.
  - `Button`: the label is the `control` role (800). It is 16 px by default and at `lg`, 14 px at `sm` and 12 px at `xs`; `lg` grows to a 48 px target. `outline` and `secondary` rest on the control border, so they show on the dark surface. `ghost` and `link` no longer carry a resting shadow.
  - `app.css` resets a button's family and size inside the `afo-base` layer. Unlayered, it beat every `text-*` a component declared, so a real button rendered at the page's size whatever its `size`, and a link styled as a button came out smaller than the button beside it. Fields keep the unlayered reset and the page's 16 px.
  - `TabsTrigger`, `ToggleGroupItem`, `SelectTrigger`, `ComboboxTrigger`, `NavigationMenuTrigger` and the calendar's days now say what they were rendering — the size of the text around them — so they look the same as before. A `SidebarMenuButton` rendered as a real button takes the 14 px its link form always had.
  - An ink panel (`AccessPanel`, `SetupPanelIntro`) stays dark on either theme, so the action on it stays the signal gradient. `AccessPanelContent` sits one step closer to the description on a phone, so a 48 px action still ends above the fold.
  - `Card`, `Table` and `StatStrip` are drawn by a hairline instead of a shadow. `CardTitle` is a 20 px sentence-case title (16 px in a small card) and `CardDescription` is 14 px secondary text. A micro-caps label above a figure is `Text` in the `eyebrow` role.
  - Light theme: the primary action, checked controls, progress and active rails are turquoise ink with white text instead of cyan, and floating surfaces take the soft shadow. The dark theme keeps the signal gradient.
  - Components read the themed aliases `--afo-action-fill`, `--afo-action-on-fill`, `--afo-surface-shadow`, `--afo-floating-shadow` and `--afo-overlay-shadow`, never the gradient or the shadow tokens directly.
  - `Table` and `DataTable` read the `data` role's tracking; the `--afo-letter-spacing-athletic` variable they used was never defined.

  A screen that set a label in micro-caps through `CardTitle` should move it to `Text role="eyebrow"`. A button with `size="sm"` or `size="xs"` gets smaller than before; one that should keep its size takes the default.

## 0.17.1

### Patch Changes

- 38d01f9: Keep the table `AreaChart` and `BarChart` carry for assistive technology inside the screen. The table was hidden by its own class, and a table ignores a width under its content's, so its box stayed as wide as its longest row and hung past the edge of a phone. A hidden block now holds it and the table may wrap, so nothing of it leaves a 320 px screen. `[data-slot="chart-table"]` still names the table and its rows read as before.

## 0.17.0

### Minor Changes

- 0fe4712: Add `AreaChart` and `BarChart` (`@allfitone/react/components/chart`) and `BarList` (`@allfitone/react/components/bar-list`). The charts draw a trend over time or a comparison across a few positions in the signal and its context, two series at most, and repeat every value as text: a table view for assistive technology and a readout that follows the pointer and the arrow keys. A missing value is a gap, never a zero. `BarList` ranks a handful of named things as bars whose name and figure stay text. The stylesheet gains `--chart-1` and `--chart-2`. `recharts` is a new dependency of the package, loaded only by products that import the chart subpath.

## 0.16.2

### Patch Changes

- cc8645b: The published stylesheet no longer ships rules that only a test ever named.

  Tailwind's automatic source detection reaches `packages/react/tests`, so a test that asserts a class string by name had that string extracted as a real candidate and emitted into `dist/styles.css`. Three rules were travelling in the package that way, none of them applied by any component: `.fade-in` and `.fade-out`, named by two negative assertions in `popover.test.tsx`, and `:has([data-slot=card-footer])` — the descendant form of the card footer rule that `0.16.1` had just fixed, put back by the very test asserting the card no longer carries it.

  Dead CSS is cheap; a misleading stylesheet is not. Anyone checking that fix by reading the published CSS would have found the defective selector still there.

  `@source not "../../tests"` stops it. Nothing a component renders changes: the components use the variant forms (`fade-in-0`, `data-[motion^=from-]:fade-in`), which are emitted from `src/components` as before.

## 0.16.1

### Patch Changes

- e0379ec: A card keeps its own bottom padding when the card nested inside it has a footer.

  `Card` drops its bottom padding when it has a footer, because the footer supplies its own. The rule was written as `:has([data-slot=card-footer])`, and `:has()` matches a **descendant** — so any card that merely _contained_ a card with a footer lost its padding too, however deep the nesting. In Allfit Studio the panel holding a client's card measured `padding-bottom: 0px` against the 20px on its sibling panels, and the footer causing it was two levels down. The rule now looks at the card's own children: `:has(> [data-slot=card-footer])`.

  The same declaration was also repeated behind `data-[size=sm]`, which said nothing the first copy did not — `size="sm"` only changes the spacing scale. It is gone.

## 0.16.0

### Minor Changes

- a3b6862: Add `TimePicker`, DatePicker's counterpart for a time of day: a typed `HH:MM` field on a 24-hour clock and a keyboard-navigable list of times every `step` minutes, with the same visible format, invalid state and translatable words. `DatePicker` gains `formatLabel`, so the visible `Format:` can be named in the product's language.

## 0.15.1

### Patch Changes

- ad90002: Ghost and link buttons no longer show the browser's own button face.

  The published stylesheet ships without Preflight, and neither variant set a background, so a `<button>` kept the user agent's light grey under near-white text: in Allfit Backoffice "Cerrar sesión", "Cancelar" and the menu toggle were nearly unreadable. Both variants are now `bg-transparent` at rest and still paint on hover and when expanded.

## 0.15.0

### Minor Changes

- d3c405e: Add `site-shell`: the shared header and footer for public product sites (`SiteHeader`, `SiteHeaderHome`, `SiteHeaderNav`, `SiteHeaderLink`, `SiteHeaderActions`, `SiteLanguageSwitch`, `SiteLanguageLink`, `SiteFooter`, `SiteFooterPartner`, `SiteFooterPartnerText`, `SiteFooterPartnerLegal`, `SiteFooterBar`, `SiteFooterParent`, `SiteFooterLinks`, `SiteFooterLink`, `SiteFooterMeta` and `SiteContainer`). It follows the document theme, so Allfit Space and Allfit Studio share one component on dark and light surfaces.

## 0.14.4

### Patch Changes

- 6ef125e: Point repository, homepage and issue links at the renamed `allfitone` GitHub organization so npm provenance matches the publishing repository.
- Updated dependencies [6ef125e]
  - @allfitone/brand@0.4.1
  - @allfitone/icons@0.5.1
  - @allfitone/tokens@0.4.1

## 0.14.3

### Patch Changes

- 349381f: The collapsed sidebar rail now centres its icons.

  Two defects added up, and the second was invisible until the first was fixed.

  **The label never left the row.** `SidebarMenuButton` clips its label with
  `truncate` when the rail collapses, which hides the text but leaves the element
  in the flex row still claiming width — and still reserving the `gap-2.5` beside
  it. Measured on a 56px rail: 20px of icon plus 10px of gap plus the label's
  remainder filled the button's 28px content box, so `justify-center` had nothing
  left to centre and every icon sat 5px left of the rail's axis. Removing the gap
  alone only moved the slack into the label. The label is now `sr-only` when
  collapsed, which takes it out of the flow while leaving it in the accessibility
  tree — it is the control's accessible name, so `hidden` would have silenced the
  whole navigation for a screen reader.

  **The header and footer kept the open inset.** `SidebarGroup` drops to
  `px-1.5` when the rail collapses; `SidebarHeader` and `SidebarFooter` stayed at
  `p-2`. Anything in them therefore sat 2px right of the navigation above it —
  an account row whose icon read as misaligned against the five below it. Both
  now take the same collapsed inset as the group.

  Measured before and after on a real 56px rail: every icon moved from 13px/23px
  and 20px/16px of surrounding space to **18px on both sides**.

  Nothing in the Explorer composes a collapsed rail, which is why the visual
  baselines never saw either defect.

## 0.14.2

### Patch Changes

- Updated dependencies [97db718]
  - @allfitone/icons@0.5.0

## 0.14.1

### Patch Changes

- 20415fd: A closing dialog no longer leaves the screen blurred after its panel is gone.

  `Dialog` and `AlertDialog` animated their panel and their backdrop out over
  different durations: the panel used `--afo-motion-enter-duration` (320ms) and
  the backdrop `--afo-motion-feedback-duration` (120ms). A CSS animation does not
  hold its end state, so the backdrop finished early and **snapped back to full
  opacity and blur**, where it stayed for the remaining 200ms until the panel's
  animation ended and the portal unmounted. What a person saw was the dialog
  closing, then the whole page sitting blurred for a beat with nothing on it.

  Both surfaces now close on `--afo-motion-exit-duration` and
  `--afo-motion-exit-easing` — the tokens that existed for exactly this and were
  used nowhere. They leave together, and the close is quicker. Opening is
  unchanged: the backdrop still lands ahead of the panel.

  `Sheet` and `Drawer` share the pattern but not the defect: they close with CSS
  transitions, which do hold their end state.

## 0.14.0

### Minor Changes

- 679be83: Remove the "logo with carrier" presentation. The Allfit One logo now appears only in its plain form, with no cyan tile behind it.

  - `BrandLogoCarrier` is removed from `@allfitone/brand/react`, `@allfitone/react/brand`, and `@allfitone/react-native/brand`. Use `BrandLogo` instead.
  - `brandGeometry.carrierPath`, `brandDimensions.logoCarrier`, `brandAssetFiles.logoCarrier`, and `brandAssetSpecifiers.logoCarrier` are removed, and `assets/logo/allfit-one-logo-carrier.svg` is no longer shipped.
  - `BrandLockup`, `ProductLockup`, `AnimatedBrandLockup`, and the lockup SVG assets render the plain cyan logo beside the wordmark. Their artwork is narrower: the Allfit One lockup is now 1438 × 480, and the Space, Studio, and Backoffice lockups are 1712, 1792, and 2340 × 480.

### Patch Changes

- Updated dependencies [679be83]
  - @allfitone/brand@0.4.0

## 0.13.2

### Patch Changes

- Updated dependencies [8662ad8]
- Updated dependencies [50d45da]
  - @allfitone/tokens@0.4.0
  - @allfitone/icons@0.4.0

## 0.13.1

### Patch Changes

- 51554bd: `DialogHeader` spaces a title from its description by 6px, matching
  `AlertDialogHeader`. The two carried 10px and 6px for the same pairing, which
  only became visible once the base reset removed the user-agent margins that had
  swamped both.

## 0.13.0

### Minor Changes

- 5ff10b3: Dialogs, alert dialogs, sheets and drawers now sit on a solid surface instead of
  the translucent glass material.

  Glass composites against whatever is behind it, so its contrast is not a
  property of the component: muted text inside a light-theme dialog measured
  4.27:1 against the composited background, under the 4.5:1 WCAG AA minimum. The
  material's own contract already reserved glass for floating chrome and gave
  content surfaces a solid fill — this applies that rule to the modal family.

  Floating chrome (select, combobox, dropdown menu, tooltip) keeps its glass.

## 0.12.1

### Patch Changes

- 414f2f3: A `reorder` glyph, for the grip a row is dragged by.

  Neither `panel` nor `more` could stand in: both open something, and this one is held
  rather than pressed. It is the affordance a list needs before it can be reordered at
  all — without it the only way to move an exercise is a menu item that moves it one
  place at a time.

- Updated dependencies [0490a4a]
- Updated dependencies [da9fb5c]
- Updated dependencies [46ac88e]
- Updated dependencies [7369f98]
- Updated dependencies [5ff339c]
- Updated dependencies [c6c935c]
- Updated dependencies [af31fdd]
- Updated dependencies [3322feb]
- Updated dependencies [bd7b7b7]
- Updated dependencies [a19c9c8]
- Updated dependencies [85360e3]
- Updated dependencies [e990493]
- Updated dependencies [414f2f3]
- Updated dependencies [a19c9c8]
- Updated dependencies [01108c0]
- Updated dependencies [e990493]
- Updated dependencies [e990493]
- Updated dependencies [01108c0]
- Updated dependencies [b9d168c]
- Updated dependencies [01108c0]
- Updated dependencies [bd7b7b7]
  - @allfitone/tokens@0.3.0
  - @allfitone/icons@0.3.0

## 0.12.0

### Minor Changes

- 15ab4e2: A horizontal `TabsList` now wraps onto a second row instead of scrolling
  horizontally. A tab pushed off the edge was a section the person had no way of
  knowing existed, and a strip of three ordinary labels stops fitting at 390px.

  Nothing changes for a strip that already fits: the list still takes the width of
  its content, so it is laid out exactly as before until wrapping is needed.

## 0.11.0

### Minor Changes

- 2d6d738: Make `app.css` deliver the browser reset it documents, without overriding the components.

  Tailwind is imported as `theme.css` and `utilities.css` only, so Preflight never lands and every heading, paragraph and list kept its user-agent margins. Those margins do not collapse inside flex or grid, so they added to whatever `gap` a component declared: a dialog's designed 10px title-to-description gap measured 41px. Consuming applications had been resetting it by hand.

  The reset sits in a new `afo-base` layer, and `styles.css` pins the layer order below `utilities`. Unlayered it would have flattened the spacing components set on themselves — `AccessPanelDescription` declares `mt-5` and rendered at 0.

  `button`, `input`, `select` and `textarea` now take `font-family`, `font-size` and `line-height` from the page instead of the `font` shorthand. The shorthand also reset `font-weight`, and being unlayered it beat the `font-extrabold` in the button's own base class: every real button rendered at the body weight, while a link styled with `buttonVariants()` kept 800 because the selector never matched an anchor.

  `Button` now specifies `font-normal`, which is what applications have rendered all along. Buttons themselves are unchanged; a link styled as a button stops being heavier than the buttons beside it.

### Patch Changes

- d59a13a: Let a `Select` popup outgrow its trigger.

  `SelectContent` was pinned to the trigger's width with `w-(--anchor-width)`, so a select in a narrow container could not display its own options: at 272px, Studio's sidebar rail gave the popup 166px, which no real organization name fits. Shortening the labels helps a short name and cannot help a long one.

  The trigger's width is the floor now rather than the ceiling, and `--available-width` — the room Base UI reports between the trigger and the edge of the viewport — is the new ceiling, so the popup grows to its content and stops there.

- 0260879: Fix six contained component defects found while auditing Allfit Studio.

  - `Badge variant="outline"` drew no outline. The base sets `border border-transparent` and the variant coloured nothing, so the badge rendered as loose text inside an invisible pill. It now uses `border-border`, the same token `Button`'s outline variant uses.
  - `AccessPanelAction` is a flex column with no gap. Right for the single action it was built around; with two it put them edge to edge, measured at 0px apart. It now declares `gap-3`.
  - `SidebarHeader` did not clip in icon mode while `SidebarContent` already did. The rail's width animates but `data-collapsible` flips at once, so header content sized for the open sidebar spilled out of the 56px rail for the length of the transition.
  - `AccessJourneyStep` dropped the left padding on its first cell only, inside a list that carries `border-y`. The first cell sat against the band's wall while the other two were inset 20px.
  - `SidebarGroup` overflowed the icon rail. The rail is 56px, `p-2` took 16, and `SidebarMenuButton` is forced to 44px in icon mode: 4px of overflow, anchored left, so the button sat off-centre. Horizontal padding is now 6px in icon mode, leaving exactly the 44px the touch-target contract requires.
  - `SetupProgressStep` took an equal share for its last step, whose connector is hidden, leaving dead space after the final label; and truncated its labels below 640px, where three steps split a phone and "IDENTIDAD" rendered as "IDENTID…". The last step now sizes to its content, and labels wrap instead of truncating until 640px.

## 0.10.0

### Minor Changes

- ee99734: Add canonical setup-shell and choice-card compositions, and preserve Sidebar element props and nested themes in the mobile portal.

## 0.9.1

### Patch Changes

- 3341318: Fix visual bugs and consistency across components:

  - `Table`/`DataTable`: numeric columns now align to the end and derive their
    header alignment from the `numeric` meta so headers and cells stay in sync.
  - `Dialog`/`AlertDialog`/`Sheet`: cap height and scroll internally so long
    content and the footer stay reachable within the viewport.
  - `IconButton`: the default variant now renders the brand gradient like
    `Button`, so the two match side by side.
  - `NavigationMenu`: restore the directional enter/exit motion that never
    applied because of invalid utility syntax.
  - `Tabs`: the horizontal list scrolls instead of overflowing when it holds
    more tabs than fit.
  - `Sidebar`: the active-item bar stays visible in the collapsed icon rail.
  - `RadioGroup`: the checked state uses the accent gradient, matching
    `Checkbox` and `Switch`.
  - `Select`: trigger text is 16px on mobile (avoids iOS zoom) and the minimum
    width is responsive so it no longer overflows narrow screens.
  - `Toaster` (Sonner): the loading spinner respects `prefers-reduced-motion`
    and the initial theme reads the current document theme to avoid a flash.
  - `Table`: selected rows now show a hover state instead of staying flat.
  - `Calendar`: keyboard focus on a day uses the system focus ring, not a faint
    1px border.
  - `Breadcrumb`: the current page no longer exposes a non-interactive
    "disabled link" role, and the default separator flips in RTL.
  - `Pagination`/`DataTable`: previous/next chevrons flip in RTL.
  - `Collapsible`: open/close now animates its height instead of snapping.
  - `Sidebar`: the menu skeleton matches the real item height, removing the
    reflow when content loads.
  - `TickRing`: announces a rounded percentage instead of a fractional value.

## 0.9.0

### Minor Changes

- 70e8490: Add `DeviceGateActions`, a responsive composition slot for product-owned
  recovery controls in compact-screen fallbacks. Clipboard, email, QR, and
  navigation behavior remain controlled by the consuming product.

## 0.8.0

### Minor Changes

- 05bd2bb: Stop control variants from inheriting the user-agent link underline, and let a
  sidebar collapse before the mobile breakpoint.

  `buttonVariants`, `SidebarMenuButton` and `NavigationMenuLink` now clear
  `text-decoration`. The published stylesheet ships without Tailwind's preflight,
  so an anchor carrying these classes rendered underlined while the equivalent
  `Button` did not: the same action looked different depending on whether it
  navigated. The `link` variant keeps its underline on hover.

  `SidebarProvider` accepts `collapseBelow`, a pixel width under which the sidebar
  starts collapsed. Between the mobile breakpoint and a comfortable desktop width
  the expanded rail was taking a fifth of the viewport from the content it frames,
  with no state between "expanded" and "offcanvas drawer". Products opt in per
  surface; omitting the prop preserves current behavior, and a controlled `open`
  is never overridden.

## 0.7.2

### Patch Changes

- Updated dependencies [36f5bf4]
  - @allfitone/brand@0.3.0

## 0.7.1

### Patch Changes

- Updated dependencies [3bbaac1]
  - @allfitone/tokens@0.2.0

## 0.7.0

### Minor Changes

- 11b2e87: Add an accessible Base UI-backed ToggleGroup with single and multiple pressed states, arrow-key navigation, disabled behavior, and the Ink & Signal active treatment.
- 760c84e: Add outlined Allfit Space, Studio, and Backoffice wordmarks plus Web, React Native, and static SVG lockups that temporarily reuse the exact canonical Allfit One logo.

### Patch Changes

- Updated dependencies [760c84e]
  - @allfitone/brand@0.2.0

## 0.6.1

### Patch Changes

- cc15747: Prevent the public application font bridge from becoming cyclic in WebKit so display typography remains visible on mobile Safari.

## 0.6.0

### Minor Changes

- dbf5f31: Add a CSS-first DeviceGate composition that replaces compact-phone product workspaces with accessible tablet-or-desktop guidance.

## 0.5.0

### Minor Changes

- c003858: Add the responsive AccessShell composition for product entry and authentication pages.

## 0.4.0

### Minor Changes

- bda1260: Add a public application baseline for global canvas, browser reset, and product-loaded font integration.

## 0.3.0

### Minor Changes

- 2c9fff1: Add the composable Combobox with single and multiple selection, grouped rich
  options, removable chips, async status composition, keyboard filtering, and
  ALLFIT ONE field and roster-list styling.
- 2ab88c1: Add keyboard-first Command and CommandDialog compositions with filtering, groups, shortcuts, disabled items, empty results, and Dialog focus behavior.
- 3740126: Add the composable DataTable layer with client and server-controlled TanStack
  state, sorting, filtering, column visibility, bulk selection actions, and
  pagination built on the canonical Table primitives.
- 3c975df: Add a typed DatePicker composition with controlled and uncontrolled values,
  visible format guidance, disabled-date validation, and accessible Calendar and
  Popover behavior.
- ed85f31: Add semantic Alert callouts with informational, success, warning, and danger
  variants, automatic icons, optional actions, and explicit live-region priority.
- 2b322e3: Add composable full and compact Progress primitives with determinate and
  indeterminate states, visible value text, reduced motion, and forced-color
  support.
- b7d78f8: Add accessible Avatar primitives with image fallback, explicit naming,
  presence states, size variants, and grouped member composition.
- e1c5594: Add the composable Popover with non-modal anchored content, responsive
  placement and collision handling, Escape and outside-press dismissal, focus
  restoration, and an opaque ALLFIT ONE raised surface.
- bfb1d91: Add the Calendar component with single-date and range selection, disabled
  matchers, locale and timezone support, responsive multi-month layouts,
  44-pixel controls, and keyboard grid navigation.
- dbbea05: Add the canonical Table primitives with comfortable and compact densities,
  keyboard-reachable responsive overflow, selected and sortable states, and
  accessible loading, empty, and error compositions.

## 0.2.0

### Minor Changes

- abfe0f7: Make the semantic icon catalog authoritative across Web and Native, honor
  standard ARIA labelling, add tree-shakeable semantic React exports, and replace
  implicit numeric size and stroke overrides with validated explicit escape
  hatches.

### Patch Changes

- abfe0f7: Add a web-only animated Allfit One brand lockup with canonical geometry, replay support, and reduced-motion handling.
- Updated dependencies [abfe0f7]
  - @allfitone/icons@0.2.0

## 0.1.1

### Patch Changes

- 4f7e001: Allow the platform adapters to consume compatible foundation package patches while npm versions, Git tags, and GitHub Releases are managed independently per package.
