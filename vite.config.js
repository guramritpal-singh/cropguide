import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The dev server does not serve index.html for a folder in public/, so /privacy/
// would show the app instead of the policy. A built site does not need this.
const publicFolders = {
  name: 'public-folder-index',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const [path, query] = req.url.split('?')
      if (path !== '/' && path.endsWith('/') && existsSync(fileURLToPath(new URL(`./public${path}index.html`, import.meta.url)))) {
        req.url = `${path}index.html${query ? `?${query}` : ''}`
      }
      next()
    })
  },
}

// Relative base so the build works at a domain root or in a sub-folder
export default defineConfig({ base: './', plugins: [react(), publicFolders] })
