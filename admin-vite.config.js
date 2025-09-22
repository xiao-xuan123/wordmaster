import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/wordmaster-admin/',
  plugins: [react()],
  build: {
    outDir: 'dist-admin',
    rollupOptions: {
      input: 'src/admin.jsx'
    }
  },
  server: {
    port: 8080
  },
  preview: {
    port: 8080
  }
})