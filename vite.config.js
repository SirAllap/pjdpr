import { defineConfig } from 'vite';

export default defineConfig({
	build: {
		target: 'es2022',
		// the 3D scene and the agent are big on purpose and load after the page
		chunkSizeWarningLimit: 2500,
	},
});
