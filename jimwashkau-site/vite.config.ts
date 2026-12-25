import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import pages from './src/data/pageMetadata.json'
import writing from './src/data/writing.json'
import { renderWritingPage, writingJsonLd } from './src/data/writingPage.ts'
import { houstonGuideJsonLd, renderHoustonGuidePage } from './src/data/houstonLocalsGuide.ts'
import { picnicPostJsonLd, renderPicnicPostPage } from './src/data/christmasPicnicPost.ts'
import { renderTexasRegistrationPage, texasRegistrationJsonLd } from './src/data/texasCarRegistrationGuide.ts'
import { renderRewindRevivalPage, rewindRevivalJsonLd } from './src/data/rewindRevival.ts'
import { findPage, renderPreviewHtml } from './scripts/page-previews.mjs'

function withCrawlableExtras<T extends { path: string }>(page: T) {
  if (page.path === '/writing') {
    return {
      ...page,
      headHtml: `<script type="application/ld+json" id="writing-jsonld">${writingJsonLd(writing)}</script>`,
      rootHtml: renderWritingPage(writing),
    }
  }
  if (page.path === '/blog/houston-christmas-picnic-skyline') {
    return {
      ...page,
      headHtml: `<script type="application/ld+json" id="christmas-picnic-jsonld">${picnicPostJsonLd()}</script>`,
      rootHtml: renderPicnicPostPage(),
    }
  }
  if (page.path === '/houston-locals-guide') {
    return {
      ...page,
      headHtml: `<script type="application/ld+json" id="houston-guide-jsonld">${houstonGuideJsonLd()}</script>`,
      rootHtml: renderHoustonGuidePage(),
    }
  }
  if (page.path === '/texas-car-registration-guide') {
    return {
      ...page,
      headHtml: `<script type="application/ld+json" id="texas-registration-jsonld">${texasRegistrationJsonLd()}</script>`,
      rootHtml: renderTexasRegistrationPage(),
    }
  }
  if (page.path === '/rewind-revival') {
    return {
      ...page,
      headHtml: `<script type="application/ld+json" id="rewind-revival-jsonld">${rewindRevivalJsonLd()}</script>`,
      rootHtml: renderRewindRevivalPage(),
    }
  }
  return page
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'page-specific-previews',
      transformIndexHtml: {
        order: 'pre',
        handler: (html, context) => renderPreviewHtml(html, withCrawlableExtras(findPage(context.path, pages))),
      },
    },
  ],
  assetsInclude: ['**/*.md'],
  resolve: {
    alias: {
      'little-droid': fileURLToPath(new URL('./vendor/littleDroid/src', import.meta.url)),
    },
    dedupe: ['react', 'react-dom', 'lucide-react'],
  },
})
