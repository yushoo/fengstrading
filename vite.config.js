import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execSync } from 'child_process'
import { PAGES, SITE_URL, STORE_SCHEMA } from './src/pageMeta.js'

function getLastUpdatedDate() {
  try {
    return execSync('git log -1 --format=%cd --date=format:%Y-%m-%d').toString().trim()
  } catch {
    return new Date().toISOString().slice(0, 10)
  }
}

const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function headFor(path) {
  const title = escapeHtml(PAGES[path].title)
  const description = escapeHtml(PAGES[path].description)
  const url = `${SITE_URL}${path}`
  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Feng's Trading" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITE_URL}/share-preview.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Inside the Feng's Trading bead store in Houston" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(STORE_SCHEMA).replace(/</g, '\\u003c')}</script>`
}

// Facebook, iMessage and similar don't run JavaScript when they preview a link, so
// each page needs its own HTML file with its details already filled in. Netlify
// serves gallery.html at /gallery ahead of the catch-all rule in _redirects.
function pageMeta() {
  const withHead = (html, path) => html.replace(/<title>.*?<\/title>/s, () => headFor(path))
  return {
    name: 'page-meta',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const template = bundle['index.html'].source
      for (const path of Object.keys(PAGES)) {
        if (path === '/') continue
        this.emitFile({ type: 'asset', fileName: `${path.slice(1)}.html`, source: withHead(template, path) })
      }
      bundle['index.html'].source = withHead(template, '/')
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), pageMeta()],
  define: {
    __LAST_UPDATED__: JSON.stringify(getLastUpdatedDate()),
  },
})
