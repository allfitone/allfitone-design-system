---
"@allfitone/react-native": patch
---

`GlassPanel` no longer looks see-through on Android. `BlurView` blurs nothing there unless it is given an experimental method and a blur target, so the translucent fill let the content behind the tab bar show through, unblurred. Android now draws a plain view, and the `glass` material takes its fill solid; `chip`, which sits on photographs, keeps its light fill. iOS is unchanged.
