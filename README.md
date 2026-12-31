# 🍸 Master Pour · 一杯成师

**A cocktail atlas that tells you what you can mix with what you already have.**

You have a few bottles, a fridge full of mixers, and a hundred browser tabs of cocktail recipes. Master Pour turns that into one useful little bar.

[**Open the free interactive app →**](https://threekk.github.io/master-pour/)

![Master Pour mobile and desktop preview](preview.png)

## What you get

- **Discover:** 303 selected community recipe records, 302 normalized drink names, and 14 playable teaching recipes in one searchable collection.
- **My bar:** pick the ingredients you already have. See matches, missing ingredients, and explicitly sourced substitutions; uncertain names stay marked for review.
- **Practice:** pour, measure, add ice, shake, stir, strain, and garnish in an interactive virtual bar. Learn mode gives the target amounts; blind mode tests your memory. Two original zero-proof exercises are included.
- **Explore:** an archive of ten source links to the global and Asian Top 50 bar rankings, 2022–2026.
- **Take it with you:** the data is exportable as JSON. The app requires no account, server, API key, or subscription; scores and pantry selections stay in the browser.

> **不是一款只会展示酒谱的网站。** 一杯成师让你从已有原料出发，解决「今晚能调什么」，并在虚拟调酒台学习真实的配比与手法。酒谱可搜索、可下载、可追溯。名吧索引连续覆盖 2022–2026。

## Run it locally

Open `index.html` directly, or run:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

To rebuild the standalone HTML (Node.js 20+; no dependencies):

```sh
node build.js
node --test core.test.js public.test.js
```

## Data & attribution

| Included | Source | Notes |
| --- | --- | --- |
| 287 community records | [OpenDrinks](https://github.com/alfg/opendrinks/tree/f446f0e9356b9b43155d207b4f7c5214d9da91ab) | MIT; upstream project expressly licenses contributed recipes |
| 16 community records | [Bar Assistant data](https://github.com/bar-assistant/data/tree/5bad994720ebd6815b740d396a40885455ab115e) | MIT public source repository |
| 14 teaching exercises | Original simulator and selected familiar classic ingredient ratios | Individual primary-source reference links where applicable |
| 10 rankings references | [The 50](https://www.the50.com/) organizer pages and published releases | Links only, not reproduced rankings |

This is a conservative, independently developed public edition. Community rows retain factual ingredient names, amounts, units, technique tags, and pinned provenance. Records that explicitly identify separate third-party upstream materials are not bundled. Neither the complete IBA data archive nor full ranked-venue lists, third-party photos, signature menus or recipe prose are redistributed. See [DATA_SOURCES.md](DATA_SOURCES.md), the two upstream license notices, and [CONTRIBUTING.md](CONTRIBUTING.md).

The names and quantities are not individually verified community recipes; missing quantities and uncertain ingredients are never invented. “Ingredients ready” means listed names only, not quantity in stock, dietary safety, actual taste, or equipment. Scores reflect the teaching simulation, not a professional certification. Educational only; alcohol-related content is intended for adults of legal drinking age. No affiliation with IBA, The 50, or source projects. Enjoy the zero-proof exercises without drinking.

If this saves you a round of searching, a ⭐ helps more people find it.
