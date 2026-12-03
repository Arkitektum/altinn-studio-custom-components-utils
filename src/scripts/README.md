# `src/scripts`

The helper functions the package exports, grouped by area. They read data model values, build elements and look up texts.

## Contents

| Path                      | What it holds                                                                                                                                                                                  |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dataHelpers.ts`          | Reading the data model: `getDataForComponent` (one value per data model binding), `getValueFromDataKey` and `hasValue`                                                                         |
| `elementHelpers.ts`       | Building the DOM: `createCustomElement` (refuses tags not on the allow-list), `addContainerElement` and `calculateFlexWidth` for grid widths, `appendChildren`, `setAttributes` and `addStyle` |
| `textResourcesHelpers.ts` | Looking up text resources set on `globalThis`, in the reader's language and then in nb, for one binding or a nested set of bindings                                                            |
| `validators.ts`           | `isValidTagName` and `isValidHeaderSize`, which check against the lists in [`constants/`](../constants/)                                                                                       |

Each file has its tests next to it as `<name>.test.ts`.
