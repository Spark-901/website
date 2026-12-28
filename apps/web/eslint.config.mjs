import { defineConfig, globalIgnores } from "eslint/config"
import nextCoreWebVitals from "eslint-config-next/core-web-vitals"
import nextTypescript from "eslint-config-next/typescript"

// eslint-config-next 16 ships native flat configs. Do not wrap these in
// FlatCompat: that is what caused the circular-structure crash in
// eslint-plugin-react. ESLint stays on 9 because the bundled plugins do not
// declare support for 10.
export default defineConfig([
  ...nextCoreWebVitals,
  ...nextTypescript,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "vendor/**"]),
])
