import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import pages from './src/data/pageMetadata.json'
import writing from './src/data/writing.json'
import { renderWritingPage, writingJsonLd } from './src/data/writingPage.ts'
import { findPage, renderPreviewHtml } from './scripts/page-previews.mjs'

function withCrawlableWriting<T extends { path: string }>(page: T) {
  if (page.path !== '/writing') return page
  return {
    ...page,
    headHtml: `<script type="application/ld+json" id="writing-jsonld">${writingJsonLd(writing)}</script>`,
    rootHtml: renderWritingPage(writing),
  }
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
        handler: (html, context) => renderPreviewHtml(html, withCrawlableWriting(findPage(context.path, pages))),
      },
    },
  ],
  assetsInclude: ['**/*.md'],
})
