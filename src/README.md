# `src`

The package source. [`index.ts`](index.ts) is the only entry point: tsup builds it into `dist/` as ESM and CommonJS, and everything it exports is the package's public API (listed in the [root README](../README.md)).

## Contents

| Path                          | What it holds                                                                                              |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------- |
| [`classes/`](classes/)        | `CustomElementHtmlAttributes`, which turns component props into element attributes                         |
| [`constants/`](constants/)    | The frozen allow-lists of custom element tag names and heading sizes                                       |
| [`scripts/`](scripts/)        | The helper functions: data, DOM elements, text resources and validators                                    |
| `index.ts`                    | Re-exports the public functions, classes, constants and types                                              |
| `relatedRepositories.test.ts` | Checks this repository's row in the related repositories table in `ARCHITECTURE.md` against `package.json` |

Tests sit next to the code they cover as `*.test.ts` and run with Jest (`yarn test`).
