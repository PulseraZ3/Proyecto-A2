
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        catalogo: resolve(__dirname, 'catalogo.html'),
        blog: resolve(__dirname, 'blog.html'),
        comercio: resolve(__dirname, 'comercio.html'),
        documentacion: resolve(__dirname, 'documentacion.html'),
        nosotros: resolve(__dirname, 'nosotros.html'),
        precios: resolve(__dirname, 'precios.html'),
        privacidad: resolve(__dirname, 'privacidad.html'),
        terminos: resolve(__dirname, 'terminos.html'),
        trabajo: resolve(__dirname, 'trabajo.html'),
      },
    },
  },
})
