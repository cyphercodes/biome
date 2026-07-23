---
"@biomejs/biome": patch
---

Fixed [#11038](https://github.com/biomejs/biome/issues/11038): The `noFloatingPromises` rule no longer reports an already-awaited async wrapper whose inferred return includes a promise union.