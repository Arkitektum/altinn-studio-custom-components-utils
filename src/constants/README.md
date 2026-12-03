# `src/constants`

The frozen allow-lists the validators in [`scripts/validators.ts`](../scripts/validators.ts) check against. Both are exported from the package and frozen, so a consumer cannot add to them.

## Contents

| Path                       | What it holds                                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------------------------- |
| `customElementTagNames.ts` | Every custom element tag name the components define, the only tags `createCustomElement` will create |
| `validSizeValues.ts`       | The heading sizes a component may ask for (`h1` to `h6`)                                             |

`allowLists.test.ts` checks that neither list can be changed at runtime.
