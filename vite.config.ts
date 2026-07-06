import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import tailwindcss from '@tailwindcss/vite';

// https://vitejs.dev/config/
export default defineConfig({
	base: '/SoraList/',
	plugins: [preact(), tailwindcss()],
	build: {
    rollupOptions: {
		input: {
			// Default HTML entry
			main: './index.html',
			// 1. Define the service worker as a new entry point
			'service-worker': './src/service-worker.ts',
		},
		output: {
			assetFileNames(chunkInfo) {
				console.log(chunkInfo.names);
				if (chunkInfo.names?.at?.(0) === 'manifest.json') {
					return '[name].[ext]';
				}
				return 'assets/[name]-[hash].[ext]';
			},
			// 2. Customize output filenames
			entryFileNames: (chunkInfo) => {
			// If the chunk is the service worker, output to root
			if (chunkInfo.name === 'service-worker') {
				return '[name].js' // outputs as /service-worker.js
			}
			// Otherwise, use the default hashed asset path
			return 'assets/[name]-[hash].js';
		},
      },
    },
  },
});
