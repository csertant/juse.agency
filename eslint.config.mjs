import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/app/**/*.{ts,tsx}", "src/components/**/*.{ts,tsx}"],
    ignores: ["src/app/(studio)/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/\\bborder-[2-9]\\b/]",
          message:
            "Every border in juse.agency must be 1px wide. Use `border` or `border-{t,r,b,l,x,y}` instead of border-2..9.",
        },
        {
          selector: "Literal[value=/\\brounded(-|$)/]",
          message:
            "juse.agency uses sharp corners only. Remove `rounded*` classes.",
        },
        {
          selector: "TemplateElement[value.raw=/\\bborder-[2-9]\\b/]",
          message:
            "Every border in juse.agency must be 1px wide. Use `border` or `border-{t,r,b,l,x,y}` instead of border-2..9.",
        },
        {
          selector: "TemplateElement[value.raw=/\\brounded(-|$)/]",
          message:
            "juse.agency uses sharp corners only. Remove `rounded*` classes.",
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
