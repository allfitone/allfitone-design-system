---
"@allfitone/react": patch
---

Buttons show keyboard focus again. Every button shadow lives in the components layer, which outranks the base layer's focus ring, so a focused button looked exactly like a resting one, and ghost and link buttons lost the ring as well. Focused buttons now draw the same chalk-and-ink ring as every other control.
