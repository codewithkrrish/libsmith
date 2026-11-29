# libsmith

[![CI](https://github.com/codewithkrrish/libsmith/actions/workflows/ci.yml/badge.svg)](https://github.com/codewithkrrish/libsmith/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node >= 18](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](package.json)

A zero-config TypeScript library starter. Clone it, rename it, ship your
library — the build, tests, linting, docs and release pipeline are already
wired up and already passing.

## Why I made this

Every time I started a small TypeScript library I lost the first evening to
the same setup: tsup or Rollup config, dual ESM/CJS exports that actually
work in both, Vitest, ESLint flat config, Prettier, TypeDoc, a CI workflow
that tests on two Node versions, and a publish workflow I trusted. I kept
copy-pasting the same files from my last project and fixing the same three
mistakes. So I finally sat down, built the setup once, properly, and made it
a template I can reuse — this repo is that setup, with the working example
library still inside so nothing in it is untested theory.

## Start here

```bash
# 1. Use this template on GitHub, or clone it
git clone https://github.com/codewithkrrish/libsmith.git my-lib
cd my-lib

# 2. Rename everything in one command
node scripts/setup.mjs my-lib --author "Your Name" --repo https://github.com/you/my-lib

# 3. Install, test, build
npm install
npm test
npm run build
```

The setup script rewrites `package.json`, the README title, the TypeDoc
project name and the LICENSE, then deletes itself. What you are left with is
your library — no trace of the template name.

No `setup` step? Just edit `package.json` by hand. The template does not
depend on the script for anything else.

## What you get

| Piece   | Choice                                      | Why this one                                                                            |
| ------- | ------------------------------------------- | --------------------------------------------------------------------------------------- |
| Build   | [tsup](https://tsup.egoist.dev/)            | One config, dual ESM + CJS output, `.d.ts` included, sourcemaps on                      |
| Tests   | [Vitest](https://vitest.dev/) + v8 coverage | Fast, Jest-like API, coverage without extra setup                                       |
| Types   | TypeScript 5, `strict` on                   | `noUncheckedIndexedAccess` included — it catches real bugs                              |
| Lint    | ESLint 9 flat config + typescript-eslint    | `no-explicit-any` is an error, not a warning                                            |
| Format  | Prettier                                    | One style, no arguments                                                                 |
| Docs    | [TypeDoc](https://typedoc.org/)             | API docs generated from your JSDoc, `npm run docs`                                      |
| CI      | GitHub Actions                              | Tests on Node 20 + 22, lint, format check, build, plus a smoke test of the built bundle |
| Publish | GitHub Actions                              | Publishing a GitHub release publishes to npm with provenance                            |

The `exports` map in `package.json` is set up so consumers get the right
entry point whether they `import` or `require`, and the right types either
way. That is the part most starters get subtly wrong.

## The example library

`src/` ships with six small, genuinely useful helpers — not a `hello()`
placeholder — so the build, tests and docs have real code to work with from
minute one. Delete them when your own code is ready; keep them if you like
them.

```ts
import { slugify, debounce, throttle, clamp, deepMerge, groupBy } from 'libsmith';

slugify('Hello, World!'); // 'hello-world'
clamp(120, 0, 100); // 100
deepMerge({ a: { x: 1 } }, { a: { y: 2 } }); // { a: { x: 1, y: 2 } }
groupBy(['one', 'two', 'three'], (w) => w.length); // { 3: ['one', 'two'], 5: ['three'] }

const save = debounce((text: string) => store.save(text), 300);
const onScroll = throttle(() => updatePosition(), 100);
```

Both `debounce` and `throttle` expose `.cancel()` (and `debounce` also has
`.flush()`). `deepMerge` never mutates its inputs and replaces arrays instead
of merging them by index — that last one is a deliberate choice, documented
in the code, because index-merging lists is how config bugs are born.

## Scripts

| Command                           | What it does                           |
| --------------------------------- | -------------------------------------- |
| `npm run build`                   | tsup: ESM + CJS + `.d.ts` into `dist/` |
| `npm run dev`                     | Same build in watch mode               |
| `npm test`                        | Vitest, once                           |
| `npm run test:watch`              | Vitest in watch mode                   |
| `npm run test:coverage`           | Vitest with v8 coverage report         |
| `npm run typecheck`               | `tsc --noEmit`                         |
| `npm run lint` / `lint:fix`       | ESLint, with optional auto-fix         |
| `npm run format` / `format:check` | Prettier write / check                 |
| `npm run docs`                    | TypeDoc API docs into `docs/`          |
| `npm run setup`                   | Rename the template (see above)        |

## Publishing your library

1. Create an npm token with publish access and add it as a repository
   secret named `NPM_TOKEN` (Settings → Secrets and variables → Actions).
2. Bump the version in `package.json`.
3. Publish a GitHub release with a matching tag (`v0.1.0`, `v0.2.0`, …).
4. The `publish.yml` workflow runs the tests, builds, and runs
   `npm publish --provenance`. Provenance links the package on npm back to
   this exact CI run.

For a first test publish, use `npm publish --dry-run` locally, or publish a
`0.0.1` and check the files list before cutting a real release.

## Project structure

```
libsmith/
├── src/                  # your library code (example helpers live here)
│   ├── index.ts          # public entry point — everything exported from here
│   ├── slugify.ts        # slugify, debounce, throttle, clamp,
│   ├── debounce.ts       # deepMerge, groupBy — delete or keep as you like
│   └── ...
├── test/                 # vitest suites, one file per module
├── scripts/
│   └── setup.mjs         # one-time rename script (deletes itself)
├── .github/workflows/
│   ├── ci.yml            # test + lint + build on Node 20/22
│   └── publish.yml       # release → npm publish with provenance
├── tsup.config.ts        # dual ESM/CJS build
├── vitest.config.ts
├── eslint.config.mjs
├── typedoc.json
└── package.json
```

## Things it won't do

- **No runtime dependencies, and no bundler config beyond tsup.** If your
  library needs a bundler feature tsup doesn't have, you will outgrow this
  template — that is fine, it is meant for small-to-medium libraries.
- **The example helpers are a starting point, not a library I maintain.**
  They are tested, but if you keep them you own them.
- **No semantic-release / auto-versioning.** Releases are manual on purpose:
  you bump the version, tag the release, CI publishes. One less magic system
  to debug at 2am.
- **Node 18 minimum.** The build targets ES2022; older Node versions are not
  tested in CI.
- **Docs are generated, not hosted.** `npm run docs` writes HTML to `docs/`
  (gitignored). Point GitHub Pages at it yourself if you want them online.

## License

MIT — see [LICENSE](LICENSE). Made by [Krrish](https://github.com/codewithkrrish).
