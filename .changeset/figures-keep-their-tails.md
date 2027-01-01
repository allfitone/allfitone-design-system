---
"@allfitone/react-native": patch
---

`Text` no longer cuts the foot of the letters that go under the line in `display`, `heading`, `data` and `poster`: «71,0 kg» read «71,0 kq». The room it adds is taken back by a negative `marginBottom`, so nothing on the screen moves. A text that sets its own `paddingBottom` replaces that room, and should set `marginBottom` too.
