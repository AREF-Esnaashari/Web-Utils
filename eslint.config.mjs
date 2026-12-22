import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/refs": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Vendored/generated output, not app source.
    "wasm/pkg/**",
    "public/ocr/**",
    // Locally installed agent skill files (gitignored), not part of this app.
    ".agents/**",
    ".claude/**",
    // Bundled extension output.
    "extension/*/dist/**",
  ]),
  {
    files: ["lib/**/*.{ts,tsx}"],
    ignores: ["lib/seo/tool-seo.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            { name: "react", message: "lib/ must remain framework-independent. Put React hooks in hooks/ and UI in components/." },
            { name: "react-dom", message: "lib/ must remain framework-independent. Put React UI in components/." },
          ],
          patterns: [
            { group: ["@/components/*", "@/components/**"], message: "lib/ must not depend on components/." },
            { group: ["@/app/*", "@/app/**"], message: "lib/ must not depend on app/." },
            { group: ["@/hooks/*", "@/hooks/**"], message: "lib/ must not depend on hooks/." },
          ],
        },
      ],
    },
  },
  {
    files: ["components/**/*.{ts,tsx}", "hooks/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            { group: ["@/app/*", "@/app/**"], message: "components/ and hooks/ must not depend on app/ routes." },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
