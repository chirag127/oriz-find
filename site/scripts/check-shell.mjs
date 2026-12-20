// Build-output check: every page uses the shared kit shell (owner decisions 2026-12-20).
// Run after `pnpm build`: node scripts/check-shell.mjs [distDir]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) pages.push(p);
  }
};
walk(dist);

const css = readdirSync(join(dist, '_astro'))
  .filter((f) => f.endsWith('.css'))
  .map((f) => readFileSync(join(dist, '_astro', f), 'utf8'))
  .join('\n');

const errors = [];
const expect = (ok, msg) => {
  if (!ok) errors.push(msg);
};

// shell.css must be imported, so Tailwind generates the kit button classes (h-9, fixed 0.5rem radius).
expect(/\.h-9\{/.test(css), 'CSS: kit class h-9 missing (import @chirag127/oriz-shell/shell.css)');
expect(css.includes('rounded-\\[0\\.5rem\\]'), 'CSS: kit class rounded-[0.5rem] missing');

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const header = html.match(/<header[^>]*data-oriz-header[\s\S]*?<\/header>/)?.[0];
  const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
  expect(header !== undefined, `${page}: no kit header`);
  expect(!header?.includes('rounded-full'), `${page}: header has rounded-full`);
  expect(!/sticky/.test(header ?? ''), `${page}: header is sticky`);
  expect(/<nav aria-label="Sidebar"/.test(html), `${page}: no kit sidebar`);
  expect(html.includes('data-oriz-frame-grid'), `${page}: not on PageFrame`);
  expect(footer.includes('AGPL-3.0-or-later'), `${page}: footer lacks AGPL-3.0-or-later`);
  expect(/href="\/legal\/cookies\/"[^>]*>Cookies</.test(footer), `${page}: footer lacks Cookies link`);
  expect(!/\bMIT\b/.test(html), `${page}: MIT wording`);
  expect(!/Cookie policy/i.test(html), `${page}: old "Cookie policy" label`);
}

const home = pages.find((p) => p.replace(/\\/g, '/') === `${dist}/index.html`);
if (home) {
  const html = readFileSync(home, 'utf8');
  expect(html.includes('data-oriz-card-description'), 'home: no kit LinkCard with a description');
}

if (errors.length > 0) {
  console.error(`check-shell FAILED (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`check-shell OK: ${pages.length} pages use the kit shell`);
