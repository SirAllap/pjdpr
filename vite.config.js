import { defineConfig } from 'vite';

export default defineConfig({
	build: {
		// Cloudflare Pages answers unknown addresses with 404.html
		rollupOptions: { input: ['index.html', '404.html'] },
		target: 'es2022',
		// the 3D scene and the agent are big on purpose and load after the page
		chunkSizeWarningLimit: 2500,
	},
});
