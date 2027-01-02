# Web components

`@allfitone/react` is the canonical component source for Allfit Studio, Allfit Backoffice, and future ALLFIT ONE Web products. It combines the compositional API expected from shadcn with Base UI behavior and ALLFIT ONE visual and accessibility contracts.

## Stack and configuration

- shadcn 4 using the Base UI implementation and the `nova` preset as structural input;
- React 19, TypeScript, and React Server Component-compatible entry points;
- Tailwind CSS 4 utilities compiled inside the package without Preflight;
- CSS variables mapped to canonical `--afo-*` tokens;
- Lucide glyphs exposed only through the semantic `FoundationIcon` vocabulary;
- dark as the initial theme and light selected with `data-afo-theme="light"`.

Product identity does not come from the preset. Component colors, typography, spacing, radii, shadows, focus, motion, and target sizes resolve through ALLFIT ONE tokens.

## Visual signature

Ink & Signal v2 uses calm blue-gray ink surfaces so one cyan signal can identify the most important action or state. The signal is intentionally scarce: a screen may contain one primary gradient action or one `AccentBlock`, not a field of competing accents.

- Primary Button is a pill filled by the themed action: the canonical signal gradient on the dark theme, turquoise ink with white text on the light one, where cyan has no contrast against the surface.
- `AccentBlock` owns the single featured surface for a session, class, timer, or next action.
- Active navigation and Card states use a restrained three-pixel rail plus a tonal wash.
- `PulseMark`, `TickRing`, condensed tabular numerals, and subtle dot texture carry the athletic signature without turning every container into decoration.
- `AnimatedBrandLockup` provides the opt-in web entrance for Allfit One. It reveals the canonical logo and wordmark once; it does not use a product logo or the secondary pulse motif.
- `IdentityCard` says who a person is, with the same drawing on the phone and on the web: the mark, her name and one line. It carries no picture, no figures and no chart, it spends no accent surface, and it stays dark on either theme.
- Glass material is reserved for floating chrome and overlays; content cards remain solid.

Visual hierarchy is intentionally quieter than the brand palette. Cyan is reserved for primary action, current selection, focus, and short semantic accents. Resting controls use neutral semantic boundaries; persistent cyan borders across every surface are not part of the system.

- Controls use a slightly recessed surface and become clearer on hover or focus.
- Content surfaces — `Card`, `Table`, `StatStrip` — are drawn by a hairline, not a shadow. Floating surfaces keep a shadow and a single semantic boundary: the canonical raised one on the dark theme and the soft `shadow.sm` on the light theme, where the ink shadow reads as a stain.
- Primary actions and checked controls carry the themed action; secondary, outline, and ghost actions remain neutral.
- A component never reads `--afo-gradient-accent`, `--afo-shadow-card`, `--afo-shadow-floating`, or `--afo-shadow-overlay` directly. It reads the themed aliases the stylesheet defines: `--afo-action-fill`, `--afo-action-on-fill`, `--afo-surface-shadow`, `--afo-floating-shadow`, and `--afo-overlay-shadow`.
- Status badges use a tinted background plus explicit text. The public status variants are `success`, `warning`, `info`, `sport`, and `destructive`.
- Component demos must show depth, disabled behavior, invalid treatment, and long content in both themes rather than relying on isolated color swatches.

Barlow Condensed belongs to brand theses, category headings, and metrics. Functional titles inside Card, Dialog, AlertDialog, Sheet, and Empty use Manrope so dense application UI preserves a clear reading hierarchy. `CardTitle` is a 20 px sentence-case title (16 px in a `size="sm"` card) and `CardDescription` is 14 px secondary text; a micro-caps label above a figure is `Text` in the `eyebrow` role, not a card title.

## Public imports

Import the two CSS entry points once at the application root:

```tsx
import "@allfitone/react/tokens.css";
import "@allfitone/react/styles.css";
```

Import components individually:

```tsx
import { Button, buttonVariants } from "@allfitone/react/components/button";
import { Dialog, DialogContent, DialogTitle } from "@allfitone/react/components/dialog";
import { IconButton } from "@allfitone/react/components/icon-button";
```

The package root remains metadata-only. There is no component barrel because explicit subpaths keep consumer bundles and ownership predictable.

## Included components

| Category | Components |
| --- | --- |
| Actions | Button, IconButton |
| Navigation | Breadcrumb, NavTabs, NavigationMenu, DropdownMenu, Pagination, Drawer, Sidebar, WorkspaceShell, SetupShell, SetupScene, Command |
| Entry | AccessShell, DeviceGate, SiteShell |
| Forms | Field, Label, Input, Textarea, SearchField, CodeField |
| Selection | Checkbox, RadioGroup, Switch, ToggleGroup, Select, Combobox, DatePicker, TimePicker, Calendar, Tabs |
| Data display | Text, TextLink, Quote, Table, DataTable, Avatar, PersonChip, Badge, Card, SpotlightCard, AreaChart, BarChart, BarList, MiniBars, IconTile, Skeleton, Empty |
| Signature | AccentBlock, StatStrip, TickRing, PulseMark, AnimatedBrandLockup, AssistantMark, AssistantCard, AssistantLine |
| Overlays | Dialog, AlertDialog, Sheet, Popover, Tooltip, CommandDialog |
| Feedback | Progress, Alert, Sonner/Toast, Spinner |
| Composition | Collapsible, Separator |

`Collapsible` and `Separator` are public compositional dependencies used by navigation and forms.

## Composition rules

- `AccessShell` owns the responsive composition for authentication and product-entry pages. Products provide brand, copy, a real anchor action, and security context without adding local layout styles. `AccessTitle` is the page `h1`, `AccessPanel` is named by its `h2`, and `AccessJourney` is reserved for a real ordered workflow.
- `SiteShell` is the public chrome of product sites such as space.allfit.one and studio.allfit.one: `SiteHeader` and `SiteFooter` with their parts. It owns no surface; every colour is a semantic token, so the same header reads as Space under `data-afo-theme="dark"` and as Studio under `data-afo-theme="light"`. Products pass their own `ProductLockup`, section links, language routes and action. `SiteHeaderNav` hides below `60rem`, where the page itself is the menu. Links accept `render` so a framework router owns navigation. `SiteContainer` is the content column every region lines up with (`min(81rem, 100% - 2 × clamp(1.25rem, 5vw, 4.5rem))`). Set `--afo-site-surface` when the page sits on a surface other than `--background`, so the scrolled header blurs over the same colour.
- `SetupScene` puts a few questions beside the product's own window and opens that window to the whole screen at the end. It is always dark. On a phone the window stays at the top and the questions are a sheet over it. The product owns the page in the window, the words and the commands; the scene owns every size, colour and movement.
- `SpotlightCard` carries the single action of a page that has nothing yet. It is not a promotional banner: once there is something to show, the page shows that instead.
- `DeviceGate` replaces a product workspace with plain device guidance on compact phones. Compose one `DeviceGateFallback` and one `DeviceGateContent`; `DeviceGateMain` owns the accessible name, the only visible `main`, and the `h1` while compact. Compose product-owned recovery controls inside `DeviceGateActions`; it arranges actions responsively without owning clipboard, email, QR, or navigation behavior. The CSS contract blocks widths below `600px` and coarse-pointer landscape viewports below `600px` high, while preserving tablet access without user-agent detection or client hydration.
- Links that look like buttons apply `buttonVariants` to an anchor or framework `Link`. They do not render through Base UI Button. Control variants suppress the user-agent link underline themselves, so a navigating action and a submitting action read identically; the `link` variant keeps its underline on hover, because there the underline is the affordance. The list `buttonVariants` returns needs no merge: no variant or size restates a property the base already set, so the anchor shows the same border, shadow, height, and icon size as the Button of that variant and size. Keep it that way when adding a variant, since two classes for one property leave the winner to the stylesheet's order.
- `Text` sets every line of copy from two choices, as on React Native: a `role` (`display`, `heading`, `body`, `label`, `eyebrow`, `control`, `data`, `poster`) that carries family, weight, line height, and tracking, and a `size` from the type scale. `as` picks the element and defaults to `p`; the typographic `role` replaces the ARIA attribute of the same name, so a line that needs an ARIA role takes a semantic element instead. `color` accepts the text colours only, and `align`, `uppercase`, and `tracking` cover the rest. `weight` replaces the role's weight for the one text that names its row or block, and `tabular` sets figures of one width. The margin is cleared: spacing belongs to the layout around the text.
- `CodeField` is the web counterpart of the React Native component for a short numeric code. One real input covers boxes drawn beneath it and hidden from assistive technology, so paste, `autocomplete="one-time-code"` and the accessible name behave as on any field; six inputs would break all three. `label` is the accessible name and is never drawn. Only digits survive, never more than `length` (6 by default). The boxes wear the `Input` surface, boundary and radius; a filled box takes the accent boundary, the box that receives the next digit takes the focus boundary while the field has keyboard focus, and `error` marks every box and is tied to the input as its description.
- `SearchField` replaces `Input type="search"`. The browser's clear mark cannot be styled and is missing in Firefox, so the field hides it and offers a named 44 px button that empties the text and returns focus. It keeps the native search role, the phone's search keyboard and Escape. It is controlled and filters nothing itself; use `Combobox` when the text chooses from a predefined list, and `Command` for a palette.
- `styles.css` declares `color-scheme` with each theme, so the parts a browser still draws, such as scrollbars, are the ones for that surface. A section that sets `data-afo-theme` carries its own.
- `Textarea` grows with its text and has no resize corner, which the browser draws and cannot be styled. `min-h-*` sets how tall it starts. A browser without `field-sizing` (Safari before 26.2, Firefox before 152) keeps the height of `rows` and scrolls.
- `Input` and `Textarea` keep their surface, text and focus ring when the browser fills them in, and `CodeField` keeps its boxes. The rule lives in `styles.css` because the browser marks its own fill important.
- A Button label is the `control` role at the React Native sizes: 16 px by default and at `lg`, 14 px at `sm`, 12 px at `xs`. `lg` is the one primary action of a screen on a 48 px target; every other size keeps the 44 px target. `outline` and `secondary` rest on the control border, which stays visible on the dark surface.
- A button owns its type size. `app.css` resets a button's family and size inside the `afo-base` layer, so a component's `text-*` wins; fields stay unlayered and keep the page's 16 px, because a smaller field makes iOS zoom the page on focus.
- Every Button variant declares its own background. Without Preflight a `<button>` otherwise keeps the user agent's face, which made `ghost` and `link` near-white text on light grey in Backoffice; both are `bg-transparent` at rest and still paint on hover and when expanded.
- Workspace navigation composes `Sidebar` and `WorkspaceShell`; product applications provide destinations and routing state rather than restyling the active signal treatment. The sidebar's edge is `--sidebar-border`. A component that sets a border width also names its colour: the published stylesheet carries no Preflight, so a bare `border` draws in the text colour.
- `SidebarProvider` accepts `collapseBelow`, a pixel width under which the sidebar starts collapsed. It exists for the band between the mobile breakpoint and a comfortable desktop width, where the expanded rail takes space the content needs but the offcanvas drawer would be premature. Pair it with `collapsible="icon"` so destinations stay reachable. Entering that band collapses the sidebar once and leaving it restores the previous preference; a controlled `open` is never overridden.
- Command provides the shared keyboard-first model for workspace destinations
  and actions. Give every root a descriptive `label`, every item a stable
  `value`, and use keywords only as search aliases. Group headings, visible
  shortcuts, disabled items, and plain-language empty results remain part of
  the composition.
- CommandDialog composes that same Command API inside Dialog. Products own the
  global shortcut and command outcomes; the component owns modal focus,
  Escape dismissal, background inertness, and focus return. A controlled
  global shortcut without `DialogTrigger` stores its invoking element and
  passes that ref to `finalFocus`.
- Breadcrumb and Pagination use real anchors or framework links. The current resource or page is always exposed semantically and never indicated by color alone.
- Drawer requires a visible or screen-reader title and serves mobile navigation or bounded secondary tasks; it does not replace Dialog for focused confirmations.
- Loading actions compose `Spinner` and `disabled`; no component adds an `isLoading` prop.
- Table preserves native caption, header, row, and cell relationships. Use
  `scrollAreaLabel` for a keyboard-focusable overflow region, `aria-sort` on
  sortable `TableHead` elements, `TableSortButton` for the column-label action,
  and a named Checkbox for every selectable row.
- Table density is `comfortable` or `compact`; compact density never reduces an
  interactive control below the 44 px target. `TableState` provides named
  loading, empty, and error rows without replacing the table structure.
- DataTable is a headless composition over Table. `useDataTable` supplies
  client-side row models by default and preserves TanStack controlled-state and
  manual server-mode options. Toolbar, filter, visibility, selection, and
  pagination controls remain independently composable.
- Avatar requires an explicit accessible intent. Give standalone identity an
  `aria-label` or `aria-labelledby`; use `decorative` only when adjacent text
  already names the same person. `AvatarImage` is silent because the root owns
  the name, and every composition includes `AvatarFallback`.
- `AvatarPresence` pairs each status color with a distinct icon and requires a
  full text label. Use `AvatarGroup` for assigned teams and name both the group
  and any `AvatarGroupCount` so hidden members remain understandable.
- ToggleGroup represents a compact set of pressed buttons for modes, locales,
  or filters. Name the group, keep the set between two and seven items, and use
  `multiple` only when simultaneous pressed values are meaningful. Values are
  arrays in both modes. If a product requires one value at all times, reject an
  empty `onValueChange` result instead of treating ToggleGroup like RadioGroup.
- ToggleGroup is not panel navigation. Use Tabs when each choice reveals a
  corresponding panel, and RadioGroup when the control submits exactly one
  form value.
- Combobox filters a known collection; it does not accept arbitrary free-form
  values. Compose `ComboboxInputGroup`, `ComboboxInput`, actions, content,
  list, and items for a single value. Add `ComboboxChips`, `ComboboxValue`,
  `ComboboxChip`, and a named `ComboboxChipRemove` for multiple selection.
- Keep `ComboboxStatus` mounted and change only its children across remote
  loading and error states so assistive technology receives consistent live
  region updates. Async collections retain selected items in `items`, even
  when those items are outside the latest result page.
- DatePicker composes a text field, Popover, and Calendar around one
  `Date | undefined` value. It supports controlled and uncontrolled use,
  commits typed input on Enter or blur, and opens from the trailing 44 px
  calendar action or `Alt+ArrowDown`.
- Keep `formatPattern` and the visible `formatHint` aligned. DatePicker rejects
  input that does not match that pattern and rejects dates matched by
  `calendarProps.disabled`; both failures remain explicit in text and through
  `aria-invalid`.
- Pass `formatLabel` with `formatHint` when the product speaks another
  language: DatePicker shows `{formatLabel}: {formatHint}` below the field.
- TimePicker keeps DatePicker's anatomy for a time of day: a typed field, a
  trailing 44 px list action and `Alt+ArrowDown`. Its value is `HH:MM` on a
  24-hour clock without date or timezone. The list offers a time every `step`
  minutes (30 by default) as a listbox that keeps focus and announces the
  active option through `aria-activedescendant`; arrows move one option,
  `PageUp`/`PageDown` one hour, `Home`/`End` the ends, `Enter` or `Space`
  selects and closes. Typed times need not fall on the step.
- Calendar supports controlled single-date and range selection through
  React DayPicker. Use `disabled` matchers for unavailable dates and
  `excludeDisabled` when a range must reset instead of crossing one.
- Pass `locale`, `lang`, `weekStartsOn`, and `timeZone` from the product
  context instead of deriving timezone during server rendering. Calendar
  re-exports `DateRange` and `Matcher` from its public subpath.
- Every date and month-navigation action retains the 44 px target. Multiple
  months move from a horizontal sequence to a vertical sequence on narrow
  screens, while a single month keeps horizontal overflow contained inside
  the named calendar root.
- Popover provides non-modal, anchored context for quick inspection and
  bounded edits such as reviewing a member snapshot or adjusting a session
  value. It is not a substitute for Dialog when the task must make the
  background inert or contain focus.
- Compose `PopoverHeader`, `PopoverTitle`, and `PopoverDescription` for rich
  content. Use `side`, `align`, and their offsets on `PopoverContent` for
  placement; Base UI handles collision avoidance, Escape and outside-press
  dismissal, and focus restoration.
- Popover uses a solid raised surface from the first animation frame. It must
  not inherit translucent glass or opacity transitions that allow underlying
  tables, tabs, or text to blend through the content.
- Alert uses a distinct status icon, title, and plain-language description so
  meaning never depends on its semantic rail color. Its variants are `info`,
  `success`, `warning`, and `danger`; actions compose through `AlertAction`.
- Progress composes a visible `ProgressLabel` and `ProgressValue` with
  `ProgressTrack` and `ProgressIndicator`. Use the full variant for a task with
  supporting context and the compact variant inside dense cards or rows.
- Pass `value={null}` for indeterminate work and keep the default “In progress”
  text or provide an equally explicit value renderer. Domain values such as
  sessions published should pair a custom visible value with
  `getAriaValueText`; reduced motion leaves a static signal in the track.
- Static Alert callouts do not create a live region. Use `live="polite"` for
  non-urgent updates and `live="assertive"` only for urgent failures that
  appear dynamically. Neither priority moves focus.
- `AreaChart` draws a trend over time and `BarChart` a comparison across a few
  named positions. Both are closed: a product passes `data`, the `index` field,
  one or two `series` and its own words, never marks, colours or axes. Use a
  chart when the shape of the data is the message; a single figure belongs in
  `StatStrip` or a card, and a part of a known whole in `Progress` or
  `TickRing`.
- A chart has two colours and no third. `--chart-1` is the signal and
  `--chart-2` its context in slate, told apart by lightness as much as by hue
  (OKLab ΔE 25 in dark and 16 in light; 23 and 13 under protanopia and
  deuteranopia, both above 3:1 against their surface). The `series` type stops
  at two; a third thing to compare is a second chart. Never plot two measures
  of different scale on one chart.
- A missing value (`null`, `undefined` or a non-finite number) is a gap: the
  line breaks and the bar is absent. It is never drawn as zero. Say what the
  gap means with `missingLabel`. With an empty `data` a chart renders nothing,
  like `BarList` with no `items`: the product shows its own empty state.
- Every charted value is also text. Each chart renders a visually hidden table
  with the same rows and words, named by the required `aria-label`, and a
  readout that follows the pointer and, once the plot has focus, the arrow
  keys. `formatValue` writes the axis; `describeValue` and `formatIndex` say
  more in the readout and the table than the axis has room for. Two series get
  a legend; one series is named by the title above it.
- Charts do not animate, restate their colours in system colours under forced
  colors, and take their height from `height` (224 px by default) and their
  width from their container.
- `BarList` ranks a handful of named things on one shared scale: each row is a
  name, a figure and a bar. Name and figure are text and the bar is hidden from
  assistive technology, so it needs no table view. Rows keep the order given,
  a zero keeps its row and draws nothing, and `max` fixes the scale when the
  largest value should not fill the row.
- `TextLink` is the link inside text; `Button variant="link"` is a button that
  looks quiet and brings a button's height. `tone="inherit"` keeps the ink and
  weight of the word it opens, `underline="hover"` is for places where position
  already says it opens, and `standalone` gives a link on its own line the
  44 px target. `cover` stretches it over the `Card` it titles, which then wears
  the focus ring. `TextLinkButton` is the same word when it acts instead of
  navigating.
- `NavTabs` is the strip of pages one thing has. It looks like `Tabs` and is a
  named landmark of links; the open page takes `aria-current`. Use `Tabs` when
  the choice swaps a panel on the same page.
- `PersonChip` names a person inside something else and opens their page when it
  is rendered as a link. Without `initials` it has no avatar. `PersonChipMore`
  says how many are left out.
- `MiniBars` and `IconTile` are decoration and hidden from assistive technology:
  the figure or the sentence beside them says everything. In `MiniBars` a `null`
  is a missing period, and it is drawn fainter than a low one.
- `Quote` is a native `blockquote` for words that belong to somebody else. It
  sets no type: what it holds is `Text`.
- `IconButton` requires `aria-label` in TypeScript.
- `TickRing` requires `aria-label` in TypeScript because its `meter` value must always have a name.
- `AnimatedBrandLockup` stays on its explicit component subpath so the Motion runtime is loaded only by consumers that opt into brand animation. Change `replayKey` to replay it.
- Controlled components support `value`, `defaultValue`, and `onValueChange` through their Base UI root API.
- Dialog, AlertDialog, and Sheet support controlled state, require a title,
  contain modal focus, make the background inert, support Escape, and return
  focus to the trigger. Popover remains non-modal and returns focus after
  dismissal without disabling the surrounding workspace.
- Field errors use text, `data-invalid`, `aria-invalid`, and an explicit description/error relationship.
- Tooltips supplement a control and never carry essential instructions alone.
- Toasts use live regions and textual status without moving focus.

Every interactive target is at least `44 x 44 CSS px`. Focus uses the two-ring ALLFIT ONE treatment and remains visible in forced colors. Reduced-motion preferences collapse animations to the canonical reduced duration.

## Explorer and validation

The Explorer serves an overview at `/`, one page per foundation under `/foundations` (brand, color, typography, iconography, spacing, elevation, motion), and the interactive component catalog at `/components`, with one page per category. The retired `/ui-foundation` address forwards each of its old anchors to the matching foundation page. The catalog consumes only public `@allfitone/react` package subpaths through the local workspace, so the same imports remain valid after npm publication. Every page shares one persistent sidebar that marks the current page; on mobile it opens from the control named “Open design system navigation”.

Foundation pages list each token with its name, its CSS custom property, and its value; selecting a custom property copies it. An end-to-end test asserts that every documented custom property exists in the token stylesheet.

Every component entry has the same structure: name, description, public import path, one framed interactive example, and its behavioral contract. Categories and entries carry no codes or sequence numerals. The component index demonstrates the real idle, focus, active, and complete interaction sequence instead of using decorative status metrics.

`npm run check` runs TypeScript, lint, package builds, unit tests, axe assertions, token validation, and output-contract validation. `npm run check:e2e` builds the workspace and runs Playwright for keyboard behavior, overlay focus, theme switching, WCAG scans, target sizes, 320 px reflow, and desktop/mobile visual regression.

Before the next public package release, complete manual keyboard and NVDA testing on Windows. VoiceOver with Safari remains a required publication gate.
