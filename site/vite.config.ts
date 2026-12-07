import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readLaunch } from './launch-config.mjs'

const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'none'",
  "img-src 'self' data:",
  "font-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
].join('; ')

function launchFiles(env: Record<string, string>, base: string): Plugin {
  return {
    name: 'blackwell-launch-files',
    apply: 'build',
    transformIndexHtml(html) {
      if (html.includes('Content-Security-Policy')) return html
      return html.replace('</head>', `    <meta http-equiv="Content-Security-Policy" content="${csp}" />\n  </head>`)
    },
    closeBundle() {
      const launch = readLaunch({ ...env, VITE_BASE: base })
      writeFileSync(resolve(process.cwd(), 'dist/launch.json'), `${JSON.stringify(launch)}\n`)
    },
  }
}

function previewLegalPages(base: string): Plugin {
  const prefix = base.endsWith('/') ? base : `${base}/`
  const paths = new Set([`${prefix}privacy`, `${prefix}terms`])
  return {
    name: 'blackwell-preview-legal-pages',
    configurePreviewServer(server) {
      server.middlewares.use((request, _response, next) => {
        const [path, query] = (request.url ?? '').split(/(?=\?)/, 2)
        if (paths.has(path)) request.url = `${path}/index.html${query ?? ''}`
        next()
      })
    },
  }
}

// VITE_BASE is read at build time. Leave it unset for local `/`.
// A later GitHub Pages deploy of this repo would use `/blackwell-studio/`.
// VITE_PUBLIC_LAUNCH=true with VITE_SITE_URL=https://blackwellstudio.nl switches the public build.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const base = env.VITE_BASE || '/'

  return {
    base,
    plugins: [react(), tailwindcss(), launchFiles(env, base), previewLegalPages(base)],
    build: {
      assetsInlineLimit: 4096,
    },
  }
})
