# Contributing
A useful contribution adds a source traceable formula, improves ingredient matching, or improves the browser simulator.

- Only submit material you have the right to share under MIT, or basic recipe facts from an identified authorized source. Do not include copied text, third-party images or entire proprietary database/ranking extracts.
- Retain ingredient names, actual quantities and original units (do not estimate missing data). Flag ambiguous measurements instead of filling them in.
- Keep independent same-name recipe variants and citations separate.
- For matching bugs, attach a minimal synthetic ingredient set and the expected match/missing result.
- Build using `node build.js`, test with `node --test core.test.js public.test.js`.
