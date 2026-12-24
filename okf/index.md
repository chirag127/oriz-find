---
okf_version: "0.3"
title: "oriz-find knowledge"
description: "Repository scope, commands, and navigation for oriz-find within the ORIZ site family."
license: MIT
---

# oriz-find knowledge

Category repo for ORIZ find tools, with a Find home page and a sourced livestock helpline directory in the local Astro site.

## Scope and ownership

- Checkout: `subs/oriz-find` inside `oriz-site`.
- This repository owns its local source, commands, architecture, decisions, and review lessons. Family policy and routing belong to the [ORIZ umbrella](../../../okf/index.md).
- Catalog path: `/find/`; declared category: `find`. Manifest status is catalog metadata, not a fresh deployment check.
- This checkout has no checked-out child repositories declared in its root `.gitmodules`.

## Commands

Commands below are taken from the checked-out package manifests. Run them in the listed directory; deploy and publishing commands are not implied by a build.

### `site`

Source: [site/package.json](../site/package.json).

`pnpm install` installs this package.

| Command | Script |
| --- | --- |
| `pnpm run dev` | `astro dev` |
| `pnpm run build` | `astro build` |
| `pnpm run preview` | `astro preview` |
| `pnpm run check:shell` | `node scripts/check-shell.mjs` |

## Local sources

- [README.md](../README.md)
- [oriz.json](../oriz.json)

Package scripts and `.gitmodules` describe this checkout. Older README names and URLs may describe a retired deployment; use the umbrella route table before deploying.
