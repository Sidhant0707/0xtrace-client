// If the 'tsup' types are not available in this environment, suppress the import error
// to allow building without ambient module augmentation files.
// @ts-ignore: module 'tsup' may be missing in some environments
import { defineConfig } from "tsup";

export default (defineConfig as any)({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  minify: true
});