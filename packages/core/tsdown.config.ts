import { defineConfig } from 'tsdown';

export default defineConfig({
	dts: { generator: 'tsrs' },
	entry: 'src/index.ts',
	minify: true,
	outExtensions: () => ({ dts: '.d.ts', js: '.js' }),
	sourcemap: true,
	unbundle: true,
});
