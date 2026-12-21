# 2.0.2-fork.0 / unreleased

- Fork of content-disposition 2.0.1 (jshttp/content-disposition, by Douglas
  Christopher Wilson and contributors) at abedmurrar/content-disposition,
  with the same results and the same errors
- Strict TypeScript in `src/` (2.0.1's own, already TypeScript), compiled by
  tsc to CommonJS `index.js` at the package root instead of `dist/`, with
  2.0.1's `__esModule` marker and export order. `index.d.ts` is 2.0.1's own
  `dist/index.d.ts`
- Type-only changes for `noUncheckedIndexedAccess` and
  `exactOptionalPropertyTypes`: casts where the code already knows the value
  is there, and no `any` (the null-prototype constructor builds a
  `Record<string, string>`). The compiled JavaScript is 2.0.1's
- Requires Node.js 22 or newer
- Tests: 2.0.1's vitest specs on `node:test`, plus a property test against
  content-disposition 2.0.1
- CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, lint,
  types, and a tinybench benchmark against 2.0.1
- Tooling: Biome, TypeScript 7; `@borderless/ts-scripts`, vitest, and the
  CodeQL and Scorecard workflows are gone

2.0.1 and earlier: see https://github.com/jshttp/content-disposition/releases
