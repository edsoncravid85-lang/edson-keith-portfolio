import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'sobre.html'),
        services: resolve(__dirname, 'servicos.html'),
        store: resolve(__dirname, 'loja.html'),
      },
    },
  },
})
