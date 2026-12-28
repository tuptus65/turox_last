import inertia from '@inertiajs/vite'
import { defineConfig } from 'vite'
import RubyPlugin from 'vite-plugin-ruby'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [
    RubyPlugin(),
    react(),
    tailwindcss(),
    inertia(),
  ],
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./app/javascript', import.meta.url)),
    },
  },
  build: {
    sourcemap: true,
  },
  server: {
    host: '0.0.0.0',
    port: 3036,
    strictPort: true,
    hmr: {
      clientPort: 3036,
    },
  },
})
