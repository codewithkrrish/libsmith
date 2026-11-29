# Contributing

This is a starter template, so contributions are mostly about keeping the
setup boring and reliable. A few ground rules:

- **One job per PR.** Don't bundle a dependency bump with a config change.
- **Tests for behaviour, not for coverage numbers.** If you add a helper to
  `src/`, add tests that would have caught a real bug in it.
- **Keep the zero-config promise.** If a change needs a new config file or a
  manual step after cloning, say so in the PR — it probably doesn't belong.
- **Run the checks before pushing:** `npm run typecheck`, `npm run lint`,
  `npm run format:check`, `npm test`, `npm run build`.

Found a rough edge in the template? Open an issue with what you were trying
to do and what got in the way — that is the most useful kind of report here.
