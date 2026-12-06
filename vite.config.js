import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const certificatesDir = path.resolve(__dirname, 'certificates')

const mimeTypes = {
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
}

function serveCertificatesPlugin() {
  return {
    name: 'serve-root-certificates',
    configureServer(server) {
      server.middlewares.use('/certificates', (req, res, next) => {
        if (!req.url) return next()
        const cleanUrl = decodeURIComponent(req.url.split('?')[0])
        const filePath = path.resolve(certificatesDir, `.${cleanUrl}`)

        if (!filePath.startsWith(certificatesDir) || !fs.existsSync(filePath)) {
          return next()
        }

        const stat = fs.statSync(filePath)
        if (!stat.isFile()) return next()

        const ext = path.extname(filePath).toLowerCase()
        res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream')
        fs.createReadStream(filePath).pipe(res)
      })
    },
    writeBundle(options) {
      const outDir = options.dir || path.resolve(__dirname, 'dist')
      const targetDir = path.resolve(outDir, 'certificates')
      if (!fs.existsSync(certificatesDir)) return
      fs.mkdirSync(targetDir, { recursive: true })
      for (const entry of fs.readdirSync(certificatesDir)) {
        const src = path.join(certificatesDir, entry)
        const dest = path.join(targetDir, entry)
        if (fs.statSync(src).isFile()) {
          fs.copyFileSync(src, dest)
        }
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), serveCertificatesPlugin()],
})
