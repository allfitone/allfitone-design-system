---
"@allfitone/react-native": patch
---

`Button` no longer crashes Android when its `loading` state changes while the screen is being replaced. The label's container is never flattened now (`collapsable={false}`), so toggling its opacity cannot move the label between parents — the move Fabric rejected with «The specified child already has a parent», closing the app on every button that navigated after loading. The button looks and behaves the same on both platforms.
