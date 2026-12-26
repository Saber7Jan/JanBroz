import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Deployed as a GitHub Pages project site: https://saber7jan.github.io/JanBroz/
  base: '/JanBroz/',
})
