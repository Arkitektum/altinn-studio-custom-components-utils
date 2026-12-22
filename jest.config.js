import { fileURLToPath } from "node:url";

export default {
    testEnvironment: "jsdom",
    collectCoverage: true,
    coverageDirectory: "coverage",
    verbose: true,
    transform: {
        // A path, not the string "babel-jest": jest-config resolves that string from its own folder, which gets its
        // nested babel-jest and Babel 7, and Babel 7 cannot run the project's Babel 8 presets.
        "^.+\\.[jt]sx?$": fileURLToPath(import.meta.resolve("babel-jest"))
    }
};
