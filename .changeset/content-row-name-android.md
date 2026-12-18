---
"@allfitone/react-native": patch
---

`ContentRow`: on Android a two-line name no longer loses its last word. «Atlas Box» in a switch row showed only «Atlas»: the shrinking name was laid out narrower than it was measured, and the last word fell onto a line with no height. The name now breaks with `textBreakStrategy="simple"`.
