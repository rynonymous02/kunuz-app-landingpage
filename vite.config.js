import { fileURLToPath, URL } from 'node:url'
import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC_JADWAL_PATH = path.resolve(__dirname, 'public/jadwal.json')
const EDITOR_HTML_PATH = path.resolve(__dirname, 'tools/jadwal_editor/index.html')

function localJadwalEditorPlugin() {
  return {
    name: 'local-jadwal-editor',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlPath = (req.url || '').split('?')[0]

        if (urlPath === '/jadwal-editor' || urlPath === '/jadwal-editor/' || urlPath === '/tools/jadwal_editor' || urlPath === '/tools/jadwal_editor/') {
          res.statusCode = 200
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(fs.readFileSync(EDITOR_HTML_PATH, 'utf-8'))
          return
        }

        if (urlPath === '/__local/jadwal.json') {
          if (req.method === 'GET') {
            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(fs.readFileSync(PUBLIC_JADWAL_PATH, 'utf-8'))
            return
          }

          if (req.method === 'POST') {
            let body = ''
            req.on('data', (chunk) => {
              body += chunk
              if (body.length > 1024 * 1024) {
                res.statusCode = 413
                res.end(JSON.stringify({ error: 'Payload terlalu besar' }))
                req.destroy()
              }
            })
            req.on('end', () => {
              try {
                const parsed = JSON.parse(body)
                if (!Array.isArray(parsed)) {
                  res.statusCode = 400
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify({ error: 'Format jadwal harus berupa array JSON' }))
                  return
                }
                const formatted = JSON.stringify(parsed, null, 2) + '\n'
                fs.writeFileSync(PUBLIC_JADWAL_PATH, formatted, 'utf-8')
                res.statusCode = 200
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ ok: true }))
              } catch (err) {
                res.statusCode = 400
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ error: err.message }))
              }
            })
            return
          }
        }

        next()
      })
    }
  }
}

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [vue(), localJadwalEditorPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 5173
  }
})
