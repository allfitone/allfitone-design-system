---
"@allfitone/react-native": minor
---

`ContentRow` can draw a notice. `unread` takes the word that says the row was not yet read («Sin leer»): an accent dot sits at the end of the name's line and the word is read after the row's name, its own or the caller's `accessibilityLabel`. `note` accepts tone segments drawn on one line apart by «·» («Ayer · Vence en 29 días»), and `noteTone` gains `warning` for a deadline. The `button` trailing takes `variant: "secondary"`, the neutral pill that opens what the row reports («Ver», «Decidir»); in a row that opens, the button is also offered as the row's accessibility action so a screen reader reaches it. Existing rows are unchanged.

`ContentRow` can end in a switch: `trailing: { kind: "switch", value, onChange, disabled? }` draws `SwitchTrack` and makes the whole row the switch — pressed anywhere, read with the role `switch`, `checked` and `disabled` — and a switch that cannot move quiets the row with it.

`IconButton` takes `dot`: the accent dot on the button's corner, ringed in the canvas, for something waiting behind it. The label stays the caller's, who says what is waiting.

Adds `HeroMark` (`@allfitone/react-native/hero-mark`), the large glyph in the accent's tonal tile that heads a screen, and `Empty` (`@allfitone/react-native/empty`), the empty-state block — mark, title read as a header, phrase and an optional action — with every word from the caller.
