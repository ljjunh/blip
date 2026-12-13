import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import base from "@blip/config/eslint.base.js";

export default defineConfig(base, nextVitals);
