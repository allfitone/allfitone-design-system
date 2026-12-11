---
"@allfitone/react-native": patch
---

Two Android rendering fixes. `CodeField` no longer shows the typed code in small black type over its first box: the hidden input used `color: "transparent"`, which processes to the integer 0 and Android's Fabric reads as no colour, so it painted the digits in the default black; it now uses a transparent white. An untitled `InlineAlert` no longer spreads its sentence letter by letter: it kept the `label` role's 0.16em tracking, meant for uppercase micro-labels, and now resets it to 0. Titled alerts are unchanged.
