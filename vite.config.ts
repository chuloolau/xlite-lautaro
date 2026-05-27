import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // permite conexiones externas (necesario para túnel cloudflared)
    allowedHosts: true, // acepta cualquier Host header (trycloudflare.com, etc.)
  },
})
