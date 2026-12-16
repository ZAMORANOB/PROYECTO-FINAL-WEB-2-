import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // IMPORTANTE: cambia 'autorepuestos' por el nombre de tu repositorio en GitHub.
  // Ejemplo: si tu repo es https://github.com/usuario/mi-repo, usa base: '/mi-repo/'
  base: '/PROYECTO-FINAL-WEB-2-/',
})

