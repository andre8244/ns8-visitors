import en from '../../i18n/en.json'
import it from '../../i18n/it.json'

// The tablet as an app on the home screen: it opens on its home page,
// without the address bar of the browser, so the visitor cannot type
// another address. In the language of the browser, as the pages
const TITLES: Record<string, string> = { it: it.app.title, en: en.app.title }
// The color of the tablet pages, sky-600 of Tailwind 4
const BRAND_COLOR = '#0084d1'

// The languages of Accept-Language, by preference ("it-IT,it;q=0.9,en;q=0.8")
function preferredLanguages(header: string) {
  return header
    .split(',')
    .map((part) => {
      const [tag = '', ...params] = part.trim().split(';')
      const q = params.find((param) => param.trim().startsWith('q='))
      return { language: tag.toLowerCase().split('-')[0] ?? '', q: q ? Number(q.trim().slice(2)) : 1 }
    })
    .filter((item) => item.language && item.q > 0)
    .sort((a, b) => b.q - a.q)
    .map((item) => item.language)
}

export default defineEventHandler((event) => {
  const languages = preferredLanguages(getRequestHeader(event, 'accept-language') ?? '')
  const language = languages.find((item) => item in TITLES) ?? 'en'
  setResponseHeader(event, 'Content-Type', 'application/manifest+json')
  return {
    name: TITLES[language],
    short_name: TITLES[language],
    lang: language,
    start_url: '/kiosk',
    scope: '/kiosk',
    display: 'fullscreen',
    background_color: BRAND_COLOR,
    theme_color: BRAND_COLOR,
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }
    ]
  }
})
