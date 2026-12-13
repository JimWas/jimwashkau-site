import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';
import writing from '../src/data/writing.json' with { type: 'json' };
import contacts from '../src/data/contacts.json' with { type: 'json' };
import { linkify, renderWritingPage } from '../src/data/writingPage.ts';
import { telHref } from '../src/contactDial.ts';
import {findPage,renderPreviewHtml,siteOrigin,escapeHtml} from './page-previews.mjs';
const pages = JSON.parse(fs.readFileSync(new URL('../src/data/pageMetadata.json',import.meta.url),'utf8'));
const config=JSON.parse(fs.readFileSync(new URL('../vercel.json',import.meta.url),'utf8'));
const template=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
function content(html,key) {return html.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`))?.[1];}
for(const page of pages) {
 test(`${page.path}: server HTML and raster card describe this page`,async()=>{
   const html=fs.readFileSync(new URL(`../dist${page.path==='/'?'':page.path}/index.html`,import.meta.url),'utf8');
   assert.equal(content(html,'og:title'),content(html,'twitter:title'));
   assert.equal(content(html,'og:description'),content(html,'twitter:description'));
   assert.equal(content(html,'og:url'),siteOrigin+page.path);
   assert.equal(content(html,'og:image'),siteOrigin+page.image);
   assert.equal(content(html,'twitter:image'),siteOrigin+page.image);
   for(const key of ['og:title','og:description','og:image','twitter:card','twitter:title','twitter:image']) assert.equal((html.match(new RegExp(`(?:name|property)="${key}"`,'g'))||[]).length,1);
   assert.ok(html.includes('type="module"'));
   if(page.path!=='/blog/cambodia-free-beer') assert.ok(!html.includes('beer-promo-2.jpg'));
   const image=await sharp(fs.readFileSync(new URL('../dist'+page.image,import.meta.url))).metadata();
   assert.equal(image.format,'png');assert.equal(image.width,1200);assert.equal(image.height,630);
   assert.ok(fs.statSync(new URL('../dist'+page.image,import.meta.url)).size<5_000_000);
 });
 for(const alias of [page.path,...page.aliases||[]].filter(p=>p!=='/')) test(`${alias}: normal and trailing-slash URLs route to the right preview`,()=>{
   for(const source of [alias,alias+'/']) {
     assert.equal(findPage(source,pages).path,page.path);
     assert.equal(config.rewrites.find(rule=>rule.source===source)?.destination,page.path+'/index.html');
   }
 });
}
test('all explicit React routes have preview definitions',()=>{
 const source=fs.readFileSync(new URL('../src/App.tsx',import.meta.url),'utf8');
 for(const [,route] of source.matchAll(/currentPath === '([^']+)'/g)) {
   if(['/IPVanish','/ipvanish','/timesaver','/dating'].includes(route)) continue;
   assert.ok(pages.some(page=>[page.path,...page.aliases||[]].includes(route.replace(/\/+$/,'')||'/')),`Missing ${route}`);
 }
});
test('metadata rendering escapes text and replaces old tags instead of duplicating them',()=>{
 const html=renderPreviewHtml(template,{...pages[0],title:'A <tag> & "quote"',description:'<script>alert(1)</script>'});
 assert.ok(html.includes('A &lt;tag&gt; &amp; &quot;quote&quot;'));
 assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
 assert.equal((html.match(/<title>/g)||[]).length,1);
});
test('each page has a distinct title and image',()=>{
 assert.equal(new Set(pages.map(p=>p.title)).size,pages.length);
 assert.equal(new Set(pages.map(p=>p.image)).size,pages.length);
});
test('writing page includes the essays, FAQ schema, and sitemap entry',()=>{
 const page = pages.find(entry => entry.path === '/writing');
 assert.equal(page.description, writing.description);
 const html = fs.readFileSync(new URL('../dist/writing/index.html', import.meta.url), 'utf8');
 for (const entry of writing.entries) {
  assert.ok(html.includes(escapeHtml(entry.question)), entry.id);
  for (const paragraph of entry.paragraphs) assert.ok(html.includes(escapeHtml(paragraph)), paragraph.slice(0, 48));
 }
 const raw = html.match(/<script type="application\/ld\+json" id="writing-jsonld">([\s\S]*?)<\/script>/);
 assert.ok(raw);
 const faq = JSON.parse(raw[1])['@graph'].find(node => node['@type'] === 'FAQPage');
 assert.deepEqual(faq.mainEntity.map(item => item.name), writing.entries.map(entry => entry.question));
 assert.deepEqual(faq.mainEntity.map(item => item.acceptedAnswer.text), writing.entries.map(entry => entry.paragraphs.join('\n\n')));
 const sitemap = fs.readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
 assert.match(sitemap, /<loc>https:\/\/www\.jimwashkau.com\/writing<\/loc>/);
 for (const page of pages) {
  const loc = page.path === '/' ? `${siteOrigin}/` : `${siteOrigin}${page.path}`;
  assert.match(sitemap, new RegExp(`<loc>${loc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>`), page.path);
 }
 const robots = fs.readFileSync(new URL('../dist/robots.txt', import.meta.url), 'utf8');
 assert.match(robots, /Sitemap: https:\/\/www\.jimwashkau.com\/sitemap.xml/);
 assert.equal(/disallow:\s*\/\s*$/im.test(robots), false);
});
test('writing renderer escapes HTML and ignores empty link text', { timeout: 2000 }, () => {
 const html = renderWritingPage({
  kicker: 'A & B',
  headline: 'ignored',
  author: 'Jim <Washkau>',
  description: 'd',
  intro: 'Use <script> & "quotes"',
  entries: [{
   id: 'q&a',
   topic: 'A < B',
   question: 'What about <tags> & "quotes"?',
   paragraphs: ['See SalesBenchmarkIndex.com and <b>bold</b>.'],
  }],
  links: [
   { text: '', href: 'https://evil.example' },
   { text: 'SalesBenchmarkIndex.com', href: 'https://salesbenchmarkindex.com?q=a&b=1' },
  ],
 });
 assert.ok(html.includes('A &amp; B'));
 assert.ok(html.includes('Jim &lt;Washkau&gt;'));
 assert.ok(html.includes('Use &lt;script&gt; &amp; &quot;quotes&quot;'));
 assert.ok(html.includes('id="q&amp;a"'));
 assert.ok(html.includes('A &lt; B'));
 assert.ok(html.includes('What about &lt;tags&gt; &amp; &quot;quotes&quot;?'));
 assert.ok(html.includes('&lt;b&gt;bold&lt;/b&gt;'));
 assert.ok(html.includes('href="https://salesbenchmarkindex.com?q=a&amp;b=1"'));
 assert.equal(html.includes('<script>'), false);
 assert.equal(html.includes('https://evil.example'), false);
 assert.deepEqual(linkify('Keep SalesBenchmarkIndex.com', [{ text: '', href: 'https://evil.example' }]), [{ text: 'Keep SalesBenchmarkIndex.com' }]);
});
test('every page is indexable',()=>{
 for (const page of pages) {
  assert.equal(page.robots, undefined, page.path);
  const html = fs.readFileSync(new URL(`../dist${page.path==='/'?'':page.path}/index.html`, import.meta.url), 'utf8');
  assert.equal(html.includes('noindex'), false, page.path);
 }
});
test('contacts page stays out of the crawler HTML',()=>{
 const html=fs.readFileSync(new URL('../dist/contacts/index.html',import.meta.url),'utf8');
 const published=html.replace(/<script[\s\S]*?<\/script>/gi,'').replace(/\/assets\/[^"']+/g,'').replace(/https?:\/\/[^"'\s>]+/g,'');
 assert.equal(content(html,'robots'), undefined);
 for (const contact of contacts.contacts) {
  if (contact.name) assert.equal(published.includes(contact.name), false, contact.name);
  for (const phone of contact.phones ?? []) {
   if (phone.number) assert.equal(published.includes(phone.number), false, phone.number);
   if (phone.normalized) assert.equal(published.includes(phone.normalized), false, phone.normalized);
  }
 }
});
test('timesaver shortlink keeps the campaign URL',()=>{
 const destination='https://timesaver.gg/products/wow-forever-gold?utm_source=illphated&utm_medium=creator&utm_campaign=carry10';
 for (const source of ['/timesaver','/timesaver/']) {
  const rule=config.redirects.find(entry=>entry.source===source);
  assert.equal(rule?.destination,destination);
  assert.equal(rule?.permanent,false);
 }
 const app=fs.readFileSync(new URL('../src/App.tsx',import.meta.url),'utf8');
 assert.ok(app.includes(`window.location.replace('${destination}')`));
});
test('service-code contacts keep star and pound digits',()=>{
 assert.equal(telHref({number:'*777#',normalized:null}),'tel:*777#');
 assert.equal(telHref({number:'*22899',normalized:null}),'tel:*22899');
 assert.equal(telHref({number:'*73',normalized:null}),'tel:*73');
 assert.equal(telHref({number:'(214) 674-8613',normalized:'+12146748613'}),'tel:+12146748613');
});
