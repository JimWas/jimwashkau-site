import fs from 'node:fs/promises';
import writing from '../src/data/writing.json' with { type: 'json' };
import { renderWritingPage, writingJsonLd } from '../src/data/writingPage.ts';
import { houstonGuideJsonLd, renderHoustonGuidePage } from '../src/data/houstonLocalsGuide.ts';
import { picnicPostJsonLd, renderPicnicPostPage } from '../src/data/christmasPicnicPost.ts';
import { renderTexasRegistrationPage, texasRegistrationJsonLd } from '../src/data/texasCarRegistrationGuide.ts';
import { renderRewindRevivalPage, rewindRevivalJsonLd } from '../src/data/rewindRevival.ts';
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
  if (page.path === '/blog/houston-christmas-picnic-skyline') {
    return {
      ...page,
      headHtml: `<script type="application/ld+json" id="christmas-picnic-jsonld">${picnicPostJsonLd()}</script>`,
      rootHtml: renderPicnicPostPage(),
    };
  }
  if (page.path === '/houston-locals-guide') {
    return {
      ...page,
      headHtml: `<script type="application/ld+json" id="houston-guide-jsonld">${houstonGuideJsonLd()}</script>`,
      rootHtml: renderHoustonGuidePage(),
    };
  }
  if (page.path === '/texas-car-registration-guide') {
    return {
      ...page,
      headHtml: `<script type="application/ld+json" id="texas-registration-jsonld">${texasRegistrationJsonLd()}</script>`,
      rootHtml: renderTexasRegistrationPage(),
    };
  }
  if (page.path === '/rewind-revival') {
    return {
      ...page,
      headHtml: `<script type="application/ld+json" id="rewind-revival-jsonld">${rewindRevivalJsonLd()}</script>`,
      rootHtml: renderRewindRevivalPage(),
    };
  }
  if (page.path === '/suno-mp3') {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Suno MP3 Downloader',
      applicationCategory: 'BrowserApplication',
      applicationSubCategory: 'Chrome Extension',
      operatingSystem: 'Chrome 116+ on macOS, Windows, and Linux',
      softwareVersion: '1.2.0',
      url: `${siteOrigin}${page.path}`,
      downloadUrl: `${siteOrigin}/downloads/suno-mp3-downloader-v1.2.0.zip`,
      image: `${siteOrigin}${page.image}`,
      description: page.description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      featureList: [
        'Find songs from Suno Create, Library, and playback requests',
        'Decrypt Mango streams locally with WebCrypto',
        'Convert to a tagged 192 kbps MP3 with FFmpeg.wasm',
        'Embed title, artist, cover art, lyrics, and Suno tags',
        'Search detected tracks by title, artist, or style',
        'Label preview-only rows and locked previews honestly',
      ],
      author: { '@type': 'Person', name: 'Jim Washkau', url: siteOrigin },
    };
    return {
      ...page,
      headHtml: `<script type="application/ld+json" id="suno-mp3-jsonld">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`,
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
