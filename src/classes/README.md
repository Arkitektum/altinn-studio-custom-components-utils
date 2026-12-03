# `src/classes`

Holds `CustomElementHtmlAttributes.ts`, which builds the attribute set for a custom element from a component's props (`CustomElementProps`). Only the props given a value become attributes: some are set as the string `"true"`, some are serialized as JSON and the rest are passed through. The result is what `createCustomElement` in [`scripts/elementHelpers.ts`](../scripts/elementHelpers.ts) takes as its attributes. Its tests are in `CustomElementHtmlAttributes.test.ts`.
