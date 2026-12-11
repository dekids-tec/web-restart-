import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import boundaries from "./eslint-boundaries.mjs";

export default defineConfig([...nextVitals, ...nextTypescript, ...boundaries, globalIgnores([".next/**", "next-env.d.ts"])]);
