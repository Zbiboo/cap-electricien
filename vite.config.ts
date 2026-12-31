import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' permet d'ouvrir le site construit depuis n'importe quel dossier.
export default defineConfig({
  plugins: [react()],
  base: './',
})
