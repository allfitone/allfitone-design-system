---
"@allfitone/react": minor
---

Adds `CodeField` (`@allfitone/react/components/code-field`), the web counterpart of the React Native component, for a short numeric code such as an email verification.

- One real input covers boxes drawn beneath it and hidden from assistive technology, so paste, `autocomplete="one-time-code"` and the accessible name work as on any field. `label` is the accessible name and is never drawn.
- Only digits survive, never more than `length` (6 by default). The input asks for the numeric keyboard.
- The boxes wear the `Input` surface, boundary and radius. A filled box takes the accent boundary, the box that receives the next digit takes the focus boundary while the field has keyboard focus, and `error` marks every box and ties its message to the input. An empty `error` marks without a message.
