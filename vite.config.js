import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

function renderLegalPage(template, replacements, requiredFields, pageName) {
  const missingFields = requiredFields.filter((field) => !process.env[field]?.trim())

  if (process.env.REQUIRE_LEGAL_DATA === 'true' && missingFields.length > 0) {
    throw new Error(
      `Cannot build ${pageName}: missing GitHub Actions secrets: ${missingFields.join(', ')}`
    )
  }

  let html = template
  for (const [placeholder, field] of Object.entries(replacements)) {
    const value = process.env[field]?.trim()
    if (value) html = html.replaceAll(placeholder, escapeHtml(value))
  }

  if (missingFields.length === 0) {
    html = html.replace(
      /\s*<section class="notice" data-legal-placeholder-notice>[\s\S]*?<\/section>/i,
      ''
    )
  }

  return html
}

function wochenplanSinglePagePlugin() {
  const wochenplanHtml = readFileSync(resolve(process.cwd(), 'public/Wochenplan.html'), 'utf8')
  const wochenplanCss = readFileSync(resolve(process.cwd(), 'public/css/wochenplan.css'), 'utf8')
  const wochenplanJs = readFileSync(resolve(process.cwd(), 'public/js/wochenplan.js'), 'utf8')
  const manualHtml = readFileSync(resolve(process.cwd(), 'public/anleitung/index.html'), 'utf8')
  const impressumTemplate = readFileSync(resolve(process.cwd(), 'public/impressum/index.html'), 'utf8')
  const datenschutzTemplate = readFileSync(resolve(process.cwd(), 'public/datenschutz/index.html'), 'utf8')

  const impressumHtml = renderLegalPage(impressumTemplate, {
    '[Vollständiger Name]': 'LEGAL_NAME',
    '[Straße und Hausnummer]': 'LEGAL_STREET',
    '[Postleitzahl]': 'LEGAL_POSTAL_CODE',
    '[Ort]': 'LEGAL_CITY',
    '[Land]': 'LEGAL_COUNTRY',
    '[E-Mail-Adresse]': 'LEGAL_EMAIL',
  }, [
    'LEGAL_NAME',
    'LEGAL_STREET',
    'LEGAL_POSTAL_CODE',
    'LEGAL_CITY',
    'LEGAL_COUNTRY',
    'LEGAL_EMAIL',
  ], 'Impressum')

  const datenschutzHtml = renderLegalPage(datenschutzTemplate, {
    '[Vollständiger Name]': 'LEGAL_NAME',
    '[Straße und Hausnummer]': 'LEGAL_STREET',
    '[Postleitzahl]': 'LEGAL_POSTAL_CODE',
    '[Ort]': 'LEGAL_CITY',
    '[Land]': 'LEGAL_COUNTRY',
    '[E-Mail-Adresse]': 'LEGAL_EMAIL',
    '[Name des Hosting-Anbieters]': 'HOSTING_PROVIDER_NAME',
    '[Anschrift des Hosting-Anbieters]': 'HOSTING_PROVIDER_ADDRESS',
    '[Link zur Datenschutzerklärung des Hosting-Anbieters]': 'HOSTING_PRIVACY_URL',
    '[Tatsächliche Speicherdauer laut Hosting-Anbieter eintragen]': 'SERVER_LOG_RETENTION',
  }, [
    'LEGAL_NAME',
    'LEGAL_STREET',
    'LEGAL_POSTAL_CODE',
    'LEGAL_CITY',
    'LEGAL_COUNTRY',
    'LEGAL_EMAIL',
    'HOSTING_PROVIDER_NAME',
    'HOSTING_PROVIDER_ADDRESS',
    'HOSTING_PRIVACY_URL',
    'SERVER_LOG_RETENTION',
  ], 'Datenschutzerklärung')

  const bodyMatch = wochenplanHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i)

  if (!bodyMatch) {
    throw new Error('The Wochenplan viewer HTML does not contain a body element.')
  }

  const viewerMarkup = bodyMatch[1].replace(
    /<script\b[^>]*src=["'][^"']*wochenplan\.js["'][^>]*>\s*<\/script>/i,
    ''
  )

  return {
    name: 'wochenplan-single-page',
    enforce: 'pre',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = new URL(req.url || '/', 'http://localhost').pathname

        const legalPages = {
          '/impressum': impressumHtml,
          '/impressum/': impressumHtml,
          '/impressum/index.html': impressumHtml,
          '/datenschutz': datenschutzHtml,
          '/datenschutz/': datenschutzHtml,
          '/datenschutz/index.html': datenschutzHtml,
        }
        const legalHtml = legalPages[pathname]

        if (legalHtml && (req.method === 'GET' || req.method === 'HEAD')) {
          res.statusCode = 200
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(req.method === 'HEAD' ? undefined : legalHtml)
          return
        }

        if ((pathname === '/anleitung' || pathname === '/anleitung/') && (req.method === 'GET' || req.method === 'HEAD')) {
          res.statusCode = 200
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(req.method === 'HEAD' ? undefined : manualHtml)
          return
        }

        next()
      })
    },
    generateBundle() {
      const assets = [
        ['sw.js', resolve(process.cwd(), 'sw.js')],
        ['manifest.webmanifest', resolve(process.cwd(), 'public/manifest.webmanifest')],
        ['pwa-icon.svg', resolve(process.cwd(), 'public/pwa-icon.svg')],
        ['pwa-icon-192.png', resolve(process.cwd(), 'public/pwa-icon-192.png')],
        ['pwa-icon-512.png', resolve(process.cwd(), 'public/pwa-icon-512.png')],
        ['favicon.svg', resolve(process.cwd(), 'public/favicon.svg')],
      ]

      this.emitFile({
        type: 'asset',
        fileName: 'anleitung/index.html',
        source: manualHtml,
      })

      this.emitFile({
        type: 'asset',
        fileName: 'impressum/index.html',
        source: impressumHtml,
      })

      this.emitFile({
        type: 'asset',
        fileName: 'datenschutz/index.html',
        source: datenschutzHtml,
      })

      for (const [fileName, filePath] of assets) {
        this.emitFile({
          type: 'asset',
          fileName,
          source: readFileSync(filePath),
        })
      }
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const styles = `<style id="wochenplan-viewer-styles" media="not all">\n${wochenplanCss}\n</style>`
        const viewer = `<div id="wochenplan-viewer" hidden>${viewerMarkup}</div>
<script>
(() => {
  if (new URLSearchParams(window.location.search).get('edit') === '1') return;

  const viewer = document.getElementById('wochenplan-viewer');
  if (!viewer) return;

  viewer.hidden = false;

  const viewerStyles = document.getElementById('wochenplan-viewer-styles');
  if (viewerStyles) {
    document.head.appendChild(viewerStyles);
    viewerStyles.media = 'all';
  }

  ${wochenplanJs}
})();
</script>`

        return html
          .replace('</head>', `${styles}\n</head>`)
          .replace('<!-- Wochenplan_VIEWER -->', viewer)
      },
    },
  }
}

export default defineConfig({
  publicDir: false,
  devtools: {
    apply: 'serve',
  },
  plugins: [wochenplanSinglePagePlugin(), react()],
})
