import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        automatisation: path.resolve(__dirname, "automatisation-ia/index.html"),
        automatisationTunisie: path.resolve(__dirname, "automatisation-ia/tunisie/index.html"),
        confidentialite: path.resolve(__dirname, "confidentialite/index.html"),
        demoOrangeGrove: path.resolve(__dirname, "demo/orange-grove/index.html"),
      },
    },
  },
})
