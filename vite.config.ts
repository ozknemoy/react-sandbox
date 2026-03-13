import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,           // порт dev-сервера
    host: '0.0.0.0',     // доступ с IP (опционально)
    open: true           // открыть браузер автоматически
  }
})
