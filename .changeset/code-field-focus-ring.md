---
"@allfitone/react": patch
---

`CodeField` shows keyboard focus on the box that receives the next digit instead of a ring around the whole row. The invisible input no longer wears the generic focus ring, and the active box now really takes the focus boundary: the old `peer-focus-visible` class never reached it, because the boxes are not the input's siblings. An invalid field keeps its danger boundary, and forced colors keep the input's outline.
