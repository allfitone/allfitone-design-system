---
"@allfitone/react-native": minor
---

Adds `BeforeAfter` (`@allfitone/react-native/before-after`): a figure as it is and as somebody proposes it, two tiles with an arrow in one card — the left quiet («Lo que registraste»), the right in the accent («Lo que propone») — with both figures in the poster face. Every label and value comes from the caller; the pair is read as one element, «<label>: <value>. <label>: <value>», or from `accessibilityLabel`. The tiles stack with the arrow pointing down from a text scale of 1.3. An optional `caption` sits above the pair and `children` go under a hairline.

Adds `NoteGroup` to `@allfitone/react-native/note`: several notes on one card, each with its own mark, kept apart by space alone. Notes inside it leave the ground to the group and draw a 16 mark centred on their first line.

`Monogram` can show a person's initials: `letters={2}` takes the first letter of the first and last words («Laura Gómez» → «LG»), `variant="solid"` fills the disc with the tone and writes in the status ink, and `size="lg"` draws it at 44. Existing callers are unchanged. `initialsOf` and `monogramLook` are exported beside `markOf`.
