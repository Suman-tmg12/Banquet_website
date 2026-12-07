import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    // 5174 so the public site can run next to the admin portal (which uses 5173).
    // Keep CLIENT_ORIGIN in backend/.env in sync with this port.
    port: 5174,
    strictPort: true, // Prevents Vite from silently switching to another port
  },
})