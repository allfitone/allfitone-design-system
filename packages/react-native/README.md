# @allfitone/react-native

React Native adapters for the Allfit One foundations. The package renders canonical brand geometry through `react-native-svg`, maps the shared semantic icon vocabulary through `lucide-react-native`, loads the two brand typefaces, and exposes themed primitives so products compose layout rather than palettes.

```tsx
import { Button } from "@allfitone/react-native/button";
import { ProductLockup } from "@allfitone/react-native/brand";
import { useAllfitFonts } from "@allfitone/react-native/fonts";
import { Screen } from "@allfitone/react-native/screen";
import { Text } from "@allfitone/react-native/text";
import { ThemeProvider, useTheme } from "@allfitone/react-native/theme";

function App() {
  const { loaded } = useAllfitFonts();
  if (!loaded) return null;

  return (
    <ThemeProvider theme="dark">
      <Screen>
        <ProductLockup product="space" surface="dark" accessibilityLabel="Allfit Space" />
        <Text role="display" size="4xl" uppercase>
          Todo tu fitness
        </Text>
        <Button label="Crear mi cuenta" onPress={createAccount} />
      </Screen>
    </ThemeProvider>
  );
}
```

## Fonts

The token package names Barlow Condensed and Manrope but ships no font files. React Native cannot resolve a family name that was never registered: it falls back to the platform font **silently**, with no error. `useAllfitFonts` therefore lives here rather than in each product, so two surfaces cannot load different weights of the same family.

Render nothing meaningful until `loaded` is true. Text drawn before the faces register lays out in the platform font and reflows when they arrive.

Only the seven faces `typographyRole` resolves to are loaded: Barlow Condensed SemiBold, Bold and ExtraBold Italic; Manrope Regular, Bold and ExtraBold. A role that needs a new weight adds it deliberately — every extra face is bundle weight paid on each cold start.

The italic of `poster` is its own drawn face rather than `fontStyle: "italic"`: on a custom family Android synthesises a slant instead. `poster` is for shareable artwork only; see the Typography section of `docs/FOUNDATIONS.md`.

## Peer requirements

- React Native `0.86` or newer
- React `19` or newer
- `react-native-svg` `15.15.5` or newer
- `react-native-safe-area-context` `5` or newer
- `expo-font` `57` or newer
- `expo-linear-gradient` `57` or newer

Expo projects should install the native peers through `npx expo install` so the versions match the active Expo SDK.

## Entry points

- `@allfitone/react-native/brand`: native master-brand logo plus Space, Studio, and Backoffice wordmark and shared-logo lockup components.
- `@allfitone/react-native/icons`: semantic native icon component and metadata.
- `@allfitone/react-native/tokens`: typed tokens plus touch-target, theme, and letter-spacing helpers.
- `@allfitone/react-native/fonts`: font loading and the role-to-family mapping.
- `@allfitone/react-native/theme`: `ThemeProvider`, `useTheme`, and a resolved theme.
- `@allfitone/react-native/text`: typographic component driven by `typographyRole`.
- `@allfitone/react-native/button`: pill action with the platform touch target.
- `@allfitone/react-native/sheet`: bottom panel for exchanges that are not screens.
- `@allfitone/react-native/screen`: safe-area container that paints the canvas.
- `@allfitone/react-native/gradient`: `SignalBlock`, `Scrim` and `Veil`.
- `@allfitone/react-native/glass`: `GlassPanel`, the translucent chrome material. Android has no blur, so there the `glass` material is drawn solid and `chip` keeps its light fill.
- `@allfitone/react-native/backdrop`: `AmbientBackdrop`, the soft blooms and dot grid.
- `@allfitone/react-native/brand-entrance`: the mark filling with liquid, for app launch.
- `@allfitone/react-native/text-field`: labelled text entry with a state-carrying border.
- `@allfitone/react-native/checkbox`: a statement the person affirms, with its mark.
- `@allfitone/react-native/code-field`: segmented entry for a short numeric code.
- `@allfitone/react-native/segmented-control`: a few mutually exclusive views on one track; `size="sm"` for inside a card.
- `@allfitone/react-native/inline-alert`: status message that sits with its control.
- `@allfitone/react-native/toast`: transient confirmation that floats and then leaves.
- `@allfitone/react-native/switch`: an on/off whose effect shows on the screen at once; use `checkbox` for a statement sent with a form. `SwitchTrack` is the bare track for a control that draws its label elsewhere.
- `@allfitone/react-native/switch-table`: on/off settings that share channels, one row per kind and one switch per column («Push», «Correo»); a cell can be `disabled`, `locked` on, or sit in a disabled column, and is named «<row>, <column>».
- `@allfitone/react-native/record-card`: one record read back whole — kind, the person's words, dated facts and origin.
- `@allfitone/react-native/requirement-list`: requirements that light up as they are met, such as a password's.
- `@allfitone/react-native/note`: one quiet phrase with a mark, under a form (`sm`) or beside content (`md`); not an alert. `NoteGroup` sets several notes on one card, each with its own mark, apart by space alone.
- `@allfitone/react-native/before-after`: a figure as it is and as it is proposed, two tiles with an arrow in one card — the left quiet, the right in the accent — read as «<label>: <value>. <label>: <value>» from the caller's words; the tiles stack at a large text scale. `caption` goes above the pair, `children` under a hairline.
- `@allfitone/react-native/content-row`: a row that reports a thing rather than choosing it, and `ContentGroup` to set several on one card. A notice row takes `unread` — the word, «Sin leer», read after the name while an accent dot sits at the end of the name's line — a `note` of tone segments on one line («Ayer · Vence en 29 días», the deadline in `warning`) and a `button` trailing with `variant: "secondary"`, the neutral pill («Ver», «Decidir»); in a row that opens, that button is also the row's accessibility action. `trailing: { kind: "switch" }` ends the row in `SwitchTrack` and makes the whole row the switch — role `switch`, `checked`, `disabled` — quieted with its track when it cannot move. On Android the name breaks with the simple strategy, so a short two-word name never loses its last word. `glyph` draws a mark the icon set does not hold on the same quiet tile as `icon` — the assistant's, `glyph={<AssistantMark size={20} />}` — and wins when both are given.
- `@allfitone/react-native/icon-button`: an action carried by a glyph alone, at the platform target. `dot` draws the accent dot on the corner, ringed in the canvas, for something waiting behind it; it is drawn only, so the caller says what is waiting in `accessibilityLabel`.
- `@allfitone/react-native/assistant-mark`: `AssistantMark`, the mark of the assistant — a dot over an open arc — in its four states: `rest`, `thinking` (the arc breathes, and holds still under reduced motion), `proposing` (inverted on a disc) and `alert` (the arc closes into a ring, in the warning colour). Decorative unless `accessibilityLabel` names it.
- `@allfitone/react-native/assistant-card`: `AssistantCard`, the one surface the assistant speaks from: its mark and `label` on top, what it says in `title`, the evidence as children and the person's answers in `actions`. Known by the mark and the label, never by colour alone.
- `@allfitone/react-native/assistant-line`: `AssistantLine`, one sentence of the assistant beside its mark, for a place where a card would be too much.
- `@allfitone/react-native/identity-card`: `IdentityCard`, who a person is on a card she carries between products: the brand mark with the product's `label`, her handle in `trailing`, her name and one `line` under it. No picture, figures or chart. The name takes one line while it stays large and otherwise breaks between `givenName` and `familyName`; the card keeps a bank card's proportion and grows with the person's text size. `onPress` makes it a button and draws the chevron. `accessibilityLabel` is required: it is read as one sentence. Dark on either theme.
- `@allfitone/react-native/hero-mark`: `HeroMark`, the 80 tile in the accent's tonal ground with a 32 glyph, that heads a screen with nothing else to show yet («¿Te avisamos en el teléfono?»). Always decorative.
- `@allfitone/react-native/empty`: `Empty`, what a screen says when its list is empty — the `HeroMark`, a title read as a header («Estás al día») and a phrase, all the caller's words, with the next action as `children`. Centred on its own axis; the screen decides where it sits.
- `@allfitone/react-native/monogram`: the letter that marks something with no picture, in an identity tone; `letters={2}` gives a person's initials («Laura Gómez» → «LG»), `variant="solid"` fills the disc and `size="lg"` is 44. Always derived from `name`, and decorative.
- `@allfitone/react-native/datum-row`: one datum about the person — what it is, its answer and where it came from — or «Sin responder» with «Responder».
- `@allfitone/react-native/offer-row`: a way out offered in a row — tile, label and what happens — on the signal ground (`deep`), flat and outlined (`quiet`), as a card on a sheet (`muted`), on the accent's tonal ground for something kept behind a plan (`tonal`), or as an entry of a sheet's menu (`action`, with `danger` for the destructive one).
- `@allfitone/react-native/stat-tile`: a figure somebody picks to edit, stacked under a visual (`stack`) or with its glyph beside it (`inline`).
- `@allfitone/react-native/progress-ring`: a share drawn as a ring in a tone, its centre left to the caller.
- `@allfitone/react-native/skeleton`: a block in the shape of content still loading — `line` for text, `block` for a card or picture, `circle` for an avatar — in the muted surface, breathing slowly and still when motion is reduced.
- `@allfitone/react-native/third-party`: `InstagramGlyph` and `instagramGradient`, Instagram's own mark for sharing to it. Never recolour it into the Allfit palette; white, black or the gradient only.

## Notes that are easy to get wrong

**Never set `fontWeight` alongside a role.** The weight is carried by the family the role resolves to. Combined with a custom `fontFamily`, Android synthesises a face and renders visibly heavier than the real one.

**`Text` omits the underlying `role` prop.** React Native has its own for accessibility, and its value set intersects the typographic roles at exactly `"heading"`, which silently narrows every other role away. Screen-reader semantics stay available through `accessibilityRole`.

**`tracking` is an override, not a style.** Each role carries its own letter spacing — display and poster are tight on purpose. A product whose figures read too close at its sizes passes `tracking` (in em, e.g. `0.01`) from its own import; the role's default is untouched for every other consumer.

**`Scrim` needs image beneath it.** `coverage` is where the fade *completes*, not where the image ends. If the image stops at that point, the last percent of the fade still shows image and leaves a visible seam — obvious on a light canvas, where the dark edge of a photograph meets a near-white background.

**`Veil` is not a sideways `Scrim`.** A scrim hangs from the edge where an image ends and is *clear* there, fading into the canvas to hide the seam. A veil hangs from its edge and is *opaque* there, dissolving outwards into the picture so words laid on top of it stay legible. Opposite polarities, and pointing one of them sideways would have made a component mean two things depending on which way it faced.

**`Checkbox` is a checkbox, never a switch.** A switch announces "on/off" and promises an effect the moment it moves; these affirmations land on submit, so a switch would move and do nothing. An affirmation is also an act rather than a preference, and preferences are what people flip without reading. The platform checkbox was rejected on looks, not on semantics — the mark fills with the accent colour, the same language as a filled `CodeField` box.

**`CodeField` is one input, not one per digit.** A field per digit has to simulate backspace across fields, and only one of them receives the platform's one-time-code autofill. The boxes are drawn beneath a single transparent input and hidden from assistive technology.

**`CodeField` sets no `returnKeyType` and does not accept one.** The iOS number pad has no return key, so requesting one makes the platform float a loose button over the layout.

**`SegmentedControl size="sm"` is small to the eye, not to the finger.** The track is 28 and fits its labels instead of stretching, for a chart's range or a photo's view inside a card. Each segment's `hitSlop` still reaches the 48 target, so leave room around it rather than packing other controls against its edges.

**A `Skeleton` says nothing to a screen reader.** Every block is hidden from assistive technology, because a dozen blocks each saying «loading» is noise. The screen that waits must say it once — an `accessibilityLabel` on the container, or text that stays readable — or a screen-reader user hears silence.

**One `SignalBlock` per screen.** Ink & Signal allows a single accent surface; a second one is a design error this component cannot catch.

Meaningful brand images require `accessibilityLabel`. Decorative brand images and icons remain outside the accessibility tree by default.

## Testing limits

The validation script asserts what can be imported outside Metro: the role-to-family mapping, the ratio-to-absolute conversions for line height and letter spacing, and the gradient angle conversion. Those are the silent-failure paths — each renders something plausible when wrong.

Components themselves are not yet covered. The repository has no React Native test runner, so rendering, press behaviour, and accessibility state remain unverified by automation. This is a known gap, not an oversight.
