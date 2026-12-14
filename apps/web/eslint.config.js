import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import base from "@blip/config/eslint.base.js";

const next = nextVitals.map((config) =>
  config.name === "next/typescript" ? { ...config, plugins: {} } : config
);

export default defineConfig(base, next);
