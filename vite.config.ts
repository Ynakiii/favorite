import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'WILLUBEMINE'

export default defineConfig({
  base: `/${repository}/`,
  plugins: [react(), tailwindcss()],
  define: {
    __HAS_STORY_AUDIO__: existsSync(new URL('./public/assets/audio/favorite-girl.mp3', import.meta.url)),
  },
})
