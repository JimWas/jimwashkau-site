import fs from 'node:fs/promises';
import writing from '../src/data/writing.json' with { type: 'json' };
import { renderWritingPage, writingJsonLd } from '../src/data/writingPage.ts';
import { houstonGuideJsonLd, renderHoustonGuidePage } from '../src/data/houstonLocalsGuide.ts';
import { renderPreviewHtml, siteOrigin } from './page-previews.mjs';
const output = new URL('../dist/',import.meta.url);
const template = await fs.readFile(new URL('index.html',output),'utf8');
const pages = JSON.parse(await fs.readFile(new URL('../src/data/pageMetadata.json',import.meta.url),'utf8'));
function withCrawlableExtras(page) {
  if (page.path === '/writing') {
    return {
      ...page,
      headHtml: `<script type="application/ld+json" id="writing-jsonld">${writingJsonLd(writing)}</script>`,
      rootHtml: renderWritingPage(writing),
    };
  }
  if (page.path === '/houston-locals-guide') {
    return {
      ...page,
      headHtml: `<script type="application/ld+json" id="houston-guide-jsonld">${houstonGuideJsonLd()}</script>`,
      rootHtml: renderHoustonGuidePage(),
    };
  }
  return page;
}
for(const page of pages) {
  const directory = new URL(page.path==='/'?'./':page.path.slice(1)+'/',output);
  await fs.mkdir(directory,{recursive:true});
  await fs.writeFile(new URL('index.html',directory),renderPreviewHtml(template,withCrawlableExtras(page)));
}
const urls = pages
  .map(page => `  <url><loc>${siteOrigin}${page.path === '/' ? '/' : page.path}</loc></url>`)
  .join('\n');
await fs.writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`Built crawler-readable previews for all ${pages.length} pages.`);
