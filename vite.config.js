import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const fetchBranding = async (apiBaseUrl) => {
  try {
    const base = apiBaseUrl.replace(/\/$/, '')
    const brandingUrl = base.endsWith('/api') ? `${base}/public/branding` : `${base}/api/public/branding`
    const res = await fetch(brandingUrl)
    if (!res.ok) return null
    const json = await res.json()
    return json?.data || null
  } catch {
    return null
  }
}

const brandingPlugin = (branding) => ({
  name: 'branding-html',
  transformIndexHtml() {
    const name = branding?.translatedName?.en || branding?.translatedName?.ar || branding?.name || 'Perfume Shop'
    const title = branding?.seo?.translatedTitle?.en || branding?.seo?.translatedTitle?.ar || branding?.seo?.title || name
    const description = branding?.seo?.translatedDescription?.en || branding?.seo?.translatedDescription?.ar || branding?.seo?.description || branding?.translatedTagline?.en || branding?.translatedTagline?.ar || branding?.tagline || 'Luxury perfumes with lasting scents'
    const image = branding?.seo?.ogImage || branding?.ogImage || branding?.logoUrl || ''
    const favicon = branding?.faviconUrl || branding?.logoUrl || '/images/favicon.png'

    const tags = [
      { tag: 'meta', attrs: { name: 'description', content: description }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:type', content: 'website' }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:title', content: title }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:description', content: description }, injectTo: 'head' },
      { tag: 'meta', attrs: { name: 'twitter:title', content: title }, injectTo: 'head' },
      { tag: 'meta', attrs: { name: 'twitter:description', content: description }, injectTo: 'head' },
      { tag: 'link', attrs: { rel: 'icon', type: 'image/png', href: favicon }, injectTo: 'head' },
      { tag: 'link', attrs: { rel: 'apple-touch-icon', href: favicon }, injectTo: 'head' },
    ]

    if (image) {
      tags.push({ tag: 'meta', attrs: { property: 'og:image', content: image }, injectTo: 'head' })
      tags.push({ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' }, injectTo: 'head' })
      tags.push({ tag: 'meta', attrs: { name: 'twitter:image', content: image }, injectTo: 'head' })
    } else {
      tags.push({ tag: 'meta', attrs: { name: 'twitter:card', content: 'summary' }, injectTo: 'head' })
    }

    return [
      { tag: 'title', children: title, injectTo: 'head' },
      ...tags,
    ]
  },
})

// https://vite.dev/config/
export default defineConfig(async ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiBaseUrl = env.VITE_API_BASE_URL || process.env.VITE_API_BASE_URL || ''
  const branding = apiBaseUrl ? await fetchBranding(apiBaseUrl) : null

  return {
    plugins: [react(), brandingPlugin(branding)],
    server: {
      port: 3000,
    },
  }
})
