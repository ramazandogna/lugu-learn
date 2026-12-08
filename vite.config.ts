import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

import { signHtml } from './src/signature'

export default defineConfig({
  plugins: [vue(), tailwindcss(), { name: 'lugu-signature', transformIndexHtml: { order: 'post', handler: signHtml } }],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
