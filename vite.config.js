import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/School-sys-demo/',  // 💥 REQUIRED for GitHub Pages
  server: {
    port: 3000,
    host: '0.0.0.0',
    open: true
  }
})
