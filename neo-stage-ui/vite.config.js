import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  // ZID HATHA L'PARTIE:
  server: {
    headers: {
      "Cross-Origin-Opener-Policy": "same-origin-allow-popups", // Hatha l'Mote7
      "Cross-Origin-Embedder-Policy": "unsafe-none" // Bach ntfadew machakel o5ra
    }
  }
})