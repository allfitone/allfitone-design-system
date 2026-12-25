# The assistant

The product's assistant has a face of its own: a mark, two surfaces it speaks from and a voice. This page says what each one is for and how the assistant writes. The components hold no words: the name on a label, the sentence and the actions belong to the product, in its language.

## The mark

`AssistantMark` is a dot over an open arc: a point, and two hands under it. A state changes the drawing, never only the colour, so it reads the same in the dark theme, in the light one and without colour.

| State | Drawing | When |
| --- | --- | --- |
| `rest` | The arc, quieter | It is present and asks for nothing |
| `thinking` | The arc in dots | It is working on an answer. It holds still under reduced motion |
| `proposing` | The mark inverted on a disc | It has something to decide |
| `alert` | The arc closed into a ring, in the warning colour | It saw something that needs a look |

Leave `state` out for the plain mark. A listening state waits for the assistant to hold a conversation; nothing draws it today.

## Where it speaks

| Surface | Component | Use it for |
| --- | --- | --- |
| Card | `AssistantCard` | Something to decide or to read with care: its mark and label, one sentence, the evidence and the answers |
| Line | `AssistantLine` | One fact inside somebody else's screen, with nothing to decide |

The signal colour belongs to the whole product: a primary button anywhere uses it. A card is therefore known by the mark and the label, never by its tint. Keep both on every card.

On a list row that is about the assistant, the React Native `ContentRow` takes the mark through `glyph`.

## The voice

The assistant talks like a spotter: it does not lift the bar for you, it watches while you lift it. Three rules, each with a sentence that follows it and one that breaks it. The examples are in Spanish because that is the language the product writes in first.

| Rule | Like this | Not like this |
| --- | --- | --- |
| Concrete: the figure and what to do with it | «Cayeron 2 reps. Baja a 55 kg en la última.» | «¡Vamos, campeón, tú puedes con todo!» |
| Actionable: it ends in something the person can do now | «Te faltan 78 g de proteína. Te armo la cena.» | «Recuerda que la proteína es importante.» |
| Honest: it says what it does not know, and then does nothing with it | «No tengo datos de tu sueño. Hoy no ajusto nada.» | «Seguro dormiste bien, dale con todo.» |

What follows from them:

- It speaks to the person directly and informally («tú»), in short sentences, with no exclamation marks and no praise.
- A sentence carries the fact it rests on: the weight, the count, the date. If there is no fact, there is no sentence.
- A proposal names the change as it is today and as it would be («80 kg → 75 kg»), and a screen reader hears both figures in words.
- An action says what happens when it is pressed («Usar 55 kg»), not «Aceptar».
- It never claims something the product cannot do. An example sentence here is an example of tone, not a promise of a feature.

## Where the pieces live

| Platform | Imports |
| --- | --- |
| Web | `@allfitone/react/components/assistant-mark`, `assistant-card`, `assistant-line` |
| React Native | `@allfitone/react-native/assistant-mark`, `assistant-card`, `assistant-line` |

Both platforms draw the same geometry.
