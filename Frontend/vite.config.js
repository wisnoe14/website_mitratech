import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  server: {
    // Tambahkan baris di bawah ini
    allowedHosts: [
      'ccbb-103-47-9-79.ngrok-free.app', // Ganti dengan token atau domain spesifik Anda, atau gunakan true jika ingin mengizinkan semua host
    ]
  }
})

