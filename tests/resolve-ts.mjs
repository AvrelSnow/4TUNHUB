/**
 * Lets Node load the site's TypeScript as the bundler does: `@/` is src/,
 * and relative imports carry no extension. Node 22.18+ strips the types.
 *
 *   node --import ./tests/resolve-ts.mjs --test "tests/*.test.mjs"
 */
import { registerHooks } from "node:module";

const SRC = new URL("../src/", import.meta.url);

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/") && specifier.endsWith(".json")) {
      return { url: new URL(specifier.slice(2), SRC).href, format: "json", importAttributes: { type: "json" }, shortCircuit: true };
    }
    if (specifier.startsWith("@/")) {
      return next(new URL(specifier.slice(2) + ".ts", SRC).href, context);
    }
    if (specifier.startsWith(".") && !/\.\w+$/.test(specifier)) {
      return next(specifier + ".ts", context);
    }
    return next(specifier, context);
  },
});
