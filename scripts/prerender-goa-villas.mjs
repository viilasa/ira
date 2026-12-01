// Writes dist/goa-villas/index.html: the built SPA shell with the landing page
// pre-rendered into #root and its own <head> tags (title, description, canonical,
// Open Graph, JSON-LD). Vercel serves this file before the SPA rewrite applies.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const seo = JSON.parse(readFileSync(resolve(root, 'src/data/goaVillasSeo.json'), 'utf8'))
const { render } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-ssr-goa-villas.js')).href)

let html = readFileSync(resolve(root, 'dist/index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function replace(pattern, value, label) {
  if (!pattern.test(html)) throw new Error(`prerender: could not find ${label} in dist/index.html`)
  // Function form so "$" in the value is never treated as a replacement pattern.
  html = html.replace(pattern, () => value)
}
const metaName = (name, content) =>
  replace(new RegExp(`<meta name="${name}" content="[^"]*"\\s*/?>`), `<meta name="${name}" content="${esc(content)}" />`, name)
const metaProp = (prop, content) =>
  replace(new RegExp(`<meta property="${prop}" content="[^"]*"\\s*/?>`), `<meta property="${prop}" content="${esc(content)}" />`, prop)

replace(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`, 'title')
metaName('description', seo.description)
metaName('keywords', seo.keywords)
replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${seo.url}" />`, 'canonical')
metaProp('og:url', seo.url)
metaProp('og:title', seo.ogTitle)
metaProp('og:description', seo.description)
metaProp('og:image', seo.ogImage)
metaProp('og:image:secure_url', seo.ogImage)
metaProp('og:image:alt', seo.ogImageAlt)
metaName('twitter:title', seo.ogTitle)
metaName('twitter:description', seo.description)
metaName('twitter:image', seo.ogImage)
metaName('twitter:image:alt', seo.ogImageAlt)
metaName('geo.placename', 'Benaulim, South Goa, India')

const address = {
  '@type': 'PostalAddress',
  addressLocality: 'Benaulim',
  addressRegion: 'Goa',
  postalCode: '403716',
  addressCountry: 'IN',
}
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'RealEstateAgent',
      '@id': 'https://www.iraestates.in/#org',
      name: 'IRA Estates',
      url: 'https://www.iraestates.in/',
      logo: 'https://res.cloudinary.com/ddhhlkyut/image/upload/q_auto/f_auto/v1776102628/ira_nhitnp.svg',
      telephone: seo.phone,
      address,
      areaServed: 'South Goa',
    },
    {
      '@type': 'WebPage',
      '@id': `${seo.url}#page`,
      url: seo.url,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en-IN',
      primaryImageOfPage: seo.ogImage,
      about: { '@id': `${seo.url}#residence` },
      publisher: { '@id': 'https://www.iraestates.in/#org' },
    },
    {
      '@type': 'Residence',
      '@id': `${seo.url}#residence`,
      name: 'IRA Estates private pool villas, Benaulim, South Goa',
      description:
        'Eight 4 and 5 BHK private pool villas for sale on a 3,400 sqm site in Benaulim, South Goa, 900 m from Benaulim Beach.',
      image: seo.ogImage,
      address,
      geo: { '@type': 'GeoCoordinates', latitude: 15.263, longitude: 73.9271 },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Private swimming pool', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Private landscaped garden', value: true },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'IRA Estates', item: 'https://www.iraestates.in/' },
        { '@type': 'ListItem', position: 2, name: 'Villas for sale in South Goa', item: seo.url },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: seo.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}
replace(
  /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
  `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  'JSON-LD block',
)

// Preload the hero image so it paints as early as possible.
replace(
  /<\/head>/,
  `  <link rel="preload" as="image" href="https://res.cloudinary.com/ddhhlkyut/image/upload/q_auto,f_auto,w_1100/v1775738313/Cameraview_8_entry_vwa0af.jpg" media="(max-width: 899px)" />\n  </head>`,
  '</head>',
)

replace(/<div id="root"><\/div>/, `<div id="root">${render()}</div>`, '#root')

mkdirSync(resolve(root, 'dist/goa-villas'), { recursive: true })
writeFileSync(resolve(root, 'dist/goa-villas/index.html'), html)
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
console.log('prerender: wrote dist/goa-villas/index.html')
