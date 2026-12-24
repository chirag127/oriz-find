# oriz-find

Search and directory pages for the ORIZ site family. The Astro site in `site/` includes the Find home page and a sourced livestock helpline directory at `/find/vet-helplines/`.

Part of the ORIZ site umbrella (`oriz-site`). Shared navigation and styling come from its existing ORIZ shell and design packages.

## Local development

From `site/`, with the checked-out shared packages and dependencies available:

- `pnpm run dev` serves the site locally at `/find/`.
- `pnpm run build` generates static pages in `site/dist/`.
- `pnpm run check:shell` checks that generated pages use the shared shell.

See [repository knowledge](okf/index.md) for ownership and commands. Build output is not evidence of deployment or current helpline availability.

## License

MIT
