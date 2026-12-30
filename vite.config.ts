import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/** Counts visits. Only in the build, so working on the site locally isn't counted. */
const cloudflareAnalytics: Plugin = {
  name: 'cloudflare-analytics',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'script',
      attrs: {
        type: 'module',
        src: 'https://static.cloudflareinsights.com/beacon.min.js',
        'data-cf-beacon': '{"token": "9e27962e263f448aab2182cd296c140a"}',
      },
      injectTo: 'body',
    },
  ],
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cloudflareAnalytics],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
