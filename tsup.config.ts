import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  // One build, both module systems: ESM for bundlers, CJS for older Node.
  format: ['esm', 'cjs'],
  // Type declarations alongside the JS, so consumers get types for free.
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  outDir: 'dist',
});
