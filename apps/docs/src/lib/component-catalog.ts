import type { IconName } from "@allfitone/react/icons";

export type ComponentCategorySlug =
  | "actions"
  | "navigation"
  | "forms"
  | "selection"
  | "data-display"
  | "signature"
  | "overlays"
  | "feedback";

export type ComponentCatalogItem = {
  id: string;
  title: string;
  description: string;
  importPath: string;
  contract: readonly string[];
  category: ComponentCategorySlug;
};

export type ComponentCategory = {
  slug: ComponentCategorySlug;
  label: string;
  description: string;
  icon: IconName;
  components: readonly ComponentCatalogItem[];
};

const item = (
  category: ComponentCategorySlug,
  id: string,
  title: string,
  description: string,
  importPath: string,
  contract: readonly string[],
): ComponentCatalogItem => ({
  category,
  id,
  title,
  description,
  importPath,
  contract,
});

export const componentCategories = [
  {
    slug: "actions",
    label: "Actions",
    description: "Clear hierarchy, persistent focus and movement-sized targets.",
    icon: "add",
    components: [
      item("actions", "button", "Button", "Semantic hierarchy and movement-safe sizes for product actions.", "@allfitone/react/components/button", ["Hover / focus / active", "Disabled", "Loading", "Long content"]),
      item("actions", "icon-button", "IconButton", "Icon-only actions require an accessible name at compile time.", "@allfitone/react/components/icon-button", ["Required aria-label", "44 px target", "Disabled"]),
    ],
  },
  {
    slug: "navigation",
    label: "Navigation",
    description: "Current location stays explicit across dense workspaces, nested resources and mobile transitions.",
    icon: "menu",
    components: [
      item("navigation", "breadcrumb", "Breadcrumb", "Resource hierarchy stays readable without competing with the page title.", "@allfitone/react/components/breadcrumb", ["Current page", "Collapsed path", "Router composition", "44 px links"]),
      item("navigation", "nav-tabs", "NavTabs", "The pages one thing has, drawn like Tabs and made of links, so each one can be opened in a new window.", "@allfitone/react/components/nav-tabs", ["Named landmark", "aria-current", "44 px target", "Wraps, never scrolls"]),
      item("navigation", "navigation-menu", "NavigationMenu", "Top-level product areas expose related destinations without hiding the active context.", "@allfitone/react/components/navigation-menu", ["Arrow keys", "Escape", "Active trajectory", "Long labels"]),
      item("navigation", "dropdown-menu", "DropdownMenu", "Compact contextual actions keep organization and account controls close to their trigger.", "@allfitone/react/components/dropdown-menu", ["Arrow keys", "Typeahead", "Grouped items", "Destructive text"]),
      item("navigation", "pagination", "Pagination", "Large operational lists expose position, direction and the active page.", "@allfitone/react/components/pagination", ["Current page", "Previous / next", "Accessible labels", "Mobile collapse"]),
      item("navigation", "drawer", "Drawer", "Mobile navigation enters from the physical edge and preserves the workspace beneath it.", "@allfitone/react/components/drawer", ["Required title", "Swipe / Escape", "Focus return", "Mobile navigation"]),
      item("navigation", "workspace-shell", "Sidebar + WorkspaceShell", "The application frame keeps organization, product area and current task in one disciplined hierarchy.", "@allfitone/react/components/workspace-shell", ["Desktop sidebar", "Mobile sheet", "Collapsed state", "Landmark order"]),
      item("navigation", "setup-shell", "SetupShell", "A responsive setup frame owns product header, progress, panel hierarchy and actions.", "@allfitone/react/components/setup-shell", ["One page title", "Responsive progress", "Panel hierarchy", "Reduced motion"]),
      item("navigation", "setup-scene", "SetupScene", "A few questions beside the product's own window, which answers them and at the end becomes the whole screen.", "@allfitone/react/components/setup-scene", ["Wide / close / message / open", "Sheet on a phone", "Echo of what is written", "Reduced motion"]),
      item("navigation", "command", "Command + CommandDialog", "A shared keyboard-first command model moves through the workspace inline or inside a focused global Dialog.", "@allfitone/react/components/command", ["Filtering / groups", "Arrow keys / Enter", "Empty / disabled", "Dialog focus return"]),
    ],
  },
  {
    slug: "forms",
    label: "Forms",
    description: "Persistent labels, explicit errors and resilient text entry.",
    icon: "edit",
    components: [
      item("forms", "label", "Label", "Visible naming remains separate from placeholder content.", "@allfitone/react/components/label", ["Persistent name", "Native association", "Disabled context"]),
      item("forms", "input", "Input", "A 44 px target with theme-aware boundaries.", "@allfitone/react/components/input", ["Hover / focus", "Disabled", "Invalid", "Placeholder is not a label"]),
      item("forms", "textarea", "Textarea", "Content grows without clipping essential instructions.", "@allfitone/react/components/textarea", ["Focus", "Disabled", "Invalid", "Long content"]),
      item("forms", "code-field", "CodeField", "One real input under drawn boxes, so paste, one-time-code autofill and the accessible name work as on any field.", "@allfitone/react/components/code-field", ["Digits only", "Paste / autofill", "Invalid", "One accessible name"]),
      item("forms", "search-field", "SearchField", "A native search input with the Design System's own clear button, so the mark looks and behaves the same in every browser and theme.", "@allfitone/react/components/search-field", ["Clear returns focus", "Native search semantics", "44 px target", "Disabled"]),
      item("forms", "field", "Field", "Label, help and error text form one accessible relationship.", "@allfitone/react/components/field", ["Description relationship", "Textual error", "aria-invalid", "Error announcement"]),
    ],
  },
  {
    slug: "selection",
    label: "Selection",
    description: "State is visible through shape, position and semantics—not color alone.",
    icon: "check",
    components: [
      item("selection", "checkbox", "Checkbox", "Checked and indeterminate states retain a 44 px target.", "@allfitone/react/components/checkbox", ["Checked", "Indeterminate", "Disabled", "44 px target"]),
      item("selection", "radio-group", "RadioGroup", "Arrow-key selection follows the established composite pattern.", "@allfitone/react/components/radio-group", ["Arrow navigation", "Selected", "Disabled", "Group label"]),
      item("selection", "switch", "Switch", "Track and thumb expose state through position as well as color.", "@allfitone/react/components/switch", ["On / off", "Disabled", "Visible label", "44 px target"]),
      item("selection", "toggle-group", "ToggleGroup", "Compact modes and filters share one restrained signal rail without losing their pressed semantics.", "@allfitone/react/components/toggle-group", ["Single / multiple", "Arrow navigation", "Pressed state", "Disabled"]),
      item("selection", "select", "Select", "Grouped options support keyboard traversal and explicit labels.", "@allfitone/react/components/select", ["Open / closed", "Arrow navigation", "Grouped options", "Invalid"]),
      item("selection", "combobox", "Combobox", "Filterable predefined options support rich items, grouped directories and multiple selection without becoming a free-form search field.", "@allfitone/react/components/combobox", ["Keyboard filtering", "Single / multiple", "Grouped rich options", "Loading / empty / error"]),
      item("selection", "date-picker", "DatePicker", "Typed dates and the calendar share one controlled value, visible format guidance and explicit unavailable or invalid states.", "@allfitone/react/components/date-picker", ["Typed parsing", "Controlled / uncontrolled", "Unavailable dates", "Visible format and error"]),
      item("selection", "time-picker", "TimePicker", "A time of day can be typed or chosen from a keyboard-navigable list, with the same visible format and invalid state as DatePicker.", "@allfitone/react/components/time-picker", ["Typed 24-hour parsing", "Step-based list", "Listbox keyboard model", "Translatable words"]),
      item("selection", "calendar", "Calendar", "Session dates and training blocks preserve a 44 px grid, explicit unavailable days and keyboard navigation across months.", "@allfitone/react/components/calendar", ["Single / range", "Disabled modifiers", "Locale / timezone ready", "Arrow and page keys"]),
      item("selection", "tabs", "Tabs", "The selected state combines exposed state, weight and trajectory.", "@allfitone/react/components/tabs", ["Arrow navigation", "Selected trajectory", "Disabled", "Long labels"]),
      item("selection", "choice-card", "ChoiceCard", "A large single-action choice keeps its complete surface keyboard and pointer operable.", "@allfitone/react/components/choice-card", ["44 px target", "Button or link", "Default / muted / display", "Disabled"]),
    ],
  },
  {
    slug: "data-display",
    label: "Data display",
    description: "Compact information that stays readable under pressure.",
    icon: "business",
    components: [
      item("data-display", "text", "Text", "A role and a size set every line of copy, so one intent cannot end up at two line heights.", "@allfitone/react/components/text", ["Eight roles", "Element through as", "Text colours only", "Both themes"]),
      item("data-display", "text-link", "TextLink", "A link that keeps the size, and when asked the ink, of the text it stands in.", "@allfitone/react/components/text-link", ["Accent / inherit", "Underline or hover", "TextLinkButton acts", "44 px on its own line"]),
      item("data-display", "quote", "Quote", "Words that belong to somebody else, set apart by a rule and an indent.", "@allfitone/react/components/quote", ["Native blockquote", "Holds Text", "Long words wrap"]),
      item("data-display", "table", "Table", "Operational records keep native table relationships, explicit selection and a focusable overflow region.", "@allfitone/react/components/table", ["Comfortable / compact", "Selection and sorting", "Loading / empty / error", "320 px overflow"]),
      item("data-display", "data-table", "DataTable", "Composable controls add filtering, column visibility, selection actions and client or server pagination without replacing Table.", "@allfitone/react/components/data-table", ["Headless controlled state", "Filter and sort", "Column visibility", "Selection and pagination"]),
      item("data-display", "avatar", "Avatar", "Member and coach identity survives image failure, while presence remains recognizable without relying on color.", "@allfitone/react/components/avatar", ["Named / decorative", "Image fallback", "Icon plus presence label", "Group and count"]),
      item("data-display", "person-chip", "PersonChip", "A person named inside a notice: initials, name and why they are there.", "@allfitone/react/components/person-chip", ["Link or plain text", "44 px target", "Without initials", "And more"]),
      item("data-display", "badge", "Badge", "Short status labels always state their meaning in words.", "@allfitone/react/components/badge", ["Text plus color", "Long status", "Interactive target"]),
      item("data-display", "card", "Card", "Structured composition keeps title, action, content and footer predictable.", "@allfitone/react/components/card", ["Default / active", "Action slot", "Long content", "Responsive"]),
      item("data-display", "spotlight-card", "SpotlightCard", "The one thing to do on a page that has nothing yet, beside a picture of what it becomes.", "@allfitone/react/components/spotlight-card", ["One per page", "One action", "Picture is decorative", "Dark on both themes"]),
      item("data-display", "chart", "Chart", "A trend over time or a comparison across a few positions, drawn in the signal and its context, with every value repeated as text.", "@allfitone/react/components/chart", ["AreaChart / BarChart", "Two series at most", "Missing value is a gap", "Table view and arrow keys"]),
      item("data-display", "bar-list", "BarList", "A ranked list drawn as bars: each row is a name, a figure and a bar on a shared baseline.", "@allfitone/react/components/bar-list", ["Name and figure are text", "One shared scale", "Zero keeps its row", "Long names wrap"]),
      item("data-display", "mini-bars", "MiniBars", "The recent shape of a figure, small beside it, with the last bar as now.", "@allfitone/react/components/mini-bars", ["Decorative only", "Beside its figure", "Missing is not zero"]),
      item("data-display", "icon-tile", "IconTile", "The square an icon sits on at the start of a notice.", "@allfitone/react/components/icon-tile", ["Decorative only", "Accent / warning", "Not a button"]),
      item("data-display", "skeleton", "Skeleton", "Decorative loading placeholders respect reduced motion.", "@allfitone/react/components/skeleton", ["Decorative only", "Reduced motion", "Content-shaped"]),
      item("data-display", "empty", "Empty", "Empty states explain what happened and provide the next action.", "@allfitone/react/components/empty", ["Clear reason", "Next action", "Long content"]),
    ],
  },
  {
    slug: "signature",
    label: "Signature",
    description: "Ink & Signal brand elements: one signal per screen, athletic numerals and the pulse motif.",
    icon: "activity",
    components: [
      item("signature", "accent-block", "AccentBlock", "The single accent surface per screen carries the next action on the signal gradient.", "@allfitone/react/components/accent-block", ["One per screen", "Theme-invariant gradient", "On-accent ink text", "Dot texture"]),
      item("signature", "stat-strip", "StatStrip", "Big session metrics divided by hairlines, set in condensed tabular numerals.", "@allfitone/react/components/stat-strip", ["Tabular numerals", "Hairline dividers", "Equal-width items", "Long values"]),
      item("signature", "tick-ring", "TickRing", "Bezel-style progress built from tick dashes with a single signal arc.", "@allfitone/react/components/tick-ring", ["role=meter", "0–100 clamp", "Center label slot", "Reference geometry"]),
      item("signature", "pulse-mark", "PulseMark", "The training signal remains a secondary interface motif, separate from the canonical product logos.", "@allfitone/react/components/pulse-mark", ["aria-hidden by default", "Optional label", "currentColor stroke"]),
      item("signature", "assistant-mark", "AssistantMark", "The assistant's mark is a dot with an open arc under it, and each state changes the drawing rather than only its colour.", "@allfitone/react/components/assistant-mark", ["Plain / rest / thinking / proposing / alert", "Shape tells the state", "Reduced motion", "Dark / light"]),
      item("signature", "assistant-card", "AssistantCard", "What the assistant says when there is something to decide: its mark and name, one sentence and the actions.", "@allfitone/react/components/assistant-card", ["Known by mark and label", "No words of its own", "Two to four actions", "Dark / light"]),
      item("signature", "assistant-line", "AssistantLine", "One fact from the assistant, set inside somebody else's screen.", "@allfitone/react/components/assistant-line", ["Mark plus one sentence", "Nothing to decide", "Wraps on narrow widths"]),
      item("signature", "identity-card", "IdentityCard", "Who a person is, on a card that reads the same on her phone and on the web: the mark, her name and one line.", "@allfitone/react/components/identity-card", ["No picture, figures or chart", "Dark on either theme", "Long names take a second line", "Grows instead of cutting"]),
      item("signature", "class-cards", "Class cards", "The product's booking pattern: a featured class, a booked class and an unavailable one, composed from AccentBlock, Card, Badge and Button.", "Composition of four components", ["One featured class", "Booking states", "Inverted call to action", "Dark / light"]),
    ],
  },
  {
    slug: "overlays",
    label: "Overlays",
    description: "Focus enters with intent and returns predictably to the trigger.",
    icon: "panel",
    components: [
      item("overlays", "dialog", "Dialog", "A focused task with discoverable title and dismissal.", "@allfitone/react/components/dialog", ["Focus trap", "Escape", "Inert background", "Focus return"]),
      item("overlays", "alert-dialog", "AlertDialog", "Destructive decisions name the consequence before confirmation.", "@allfitone/react/components/alert-dialog", ["Consequence named", "Cancel path", "Focus trap", "Focus return"]),
      item("overlays", "sheet", "Sheet", "Secondary workflows stay connected to the workspace context.", "@allfitone/react/components/sheet", ["Escape", "Inert background", "Focus return", "Responsive edge"]),
      item("overlays", "tooltip", "Tooltip", "Supplementary text appears on pointer and keyboard focus.", "@allfitone/react/components/tooltip", ["Pointer / keyboard", "Supplementary only", "Escape dismisses"]),
      item("overlays", "popover", "Popover", "Anchored, non-modal context supports quick inspection and bounded edits without obscuring the workspace.", "@allfitone/react/components/popover", ["Solid raised surface", "Placement / collision", "Escape / outside press", "Focus return"]),
    ],
  },
  {
    slug: "feedback",
    label: "Feedback",
    description: "Progress and outcomes are announced without stealing focus.",
    icon: "info",
    components: [
      item("feedback", "progress", "Progress", "Training work and background operations expose their current state as readable data, not color alone.", "@allfitone/react/components/progress", ["Determinate / indeterminate", "Visible value", "Full / compact", "Reduced motion"]),
      item("feedback", "alert", "Alert", "Operational callouts pair plain-language meaning with a distinct icon and restrained status signal.", "@allfitone/react/components/alert", ["Info / success / warning / danger", "Icon plus text", "Optional action", "Explicit live priority"]),
      item("feedback", "spinner", "Spinner", "A named status indicator composes inside actions and surfaces.", "@allfitone/react/components/spinner", ["Named status", "Reduced motion", "Composed loading"]),
      item("feedback", "toast", "Sonner / Toast", "Polite, textual feedback follows the active ALLFIT ONE theme.", "@allfitone/react/components/sonner", ["Live region", "No focus steal", "Text plus color", "Dismissible"]),
    ],
  },
] as const satisfies readonly ComponentCategory[];

export const componentCategorySlugs = componentCategories.map((category) => category.slug);

export const componentCatalogItems = componentCategories.flatMap((category) => category.components);

const categoriesBySlug = new Map(componentCategories.map((category) => [category.slug, category]));
const itemsById = new Map(componentCatalogItems.map((component) => [component.id, component]));

export function isComponentCategorySlug(value: string): value is ComponentCategorySlug {
  return categoriesBySlug.has(value as ComponentCategorySlug);
}

export function getComponentCategory(slug: ComponentCategorySlug) {
  return categoriesBySlug.get(slug)!;
}

export function getComponentById(id: string) {
  return itemsById.get(id);
}

export function getComponentHref(component: ComponentCatalogItem) {
  return `/components/${component.category}#${component.id}`;
}

/** A composition documents several components at once and has no import of its own. */
export function hasImportPath(component: ComponentCatalogItem) {
  return component.importPath.startsWith("@allfitone/react/");
}
