export const siteOrigin = 'https://www.jimwashkau.com';
export const normalizePath = path => path.split('?')[0].replace(/\/+$/, '') || '/';
export function findPage(path, pages) {
  const normalized = normalizePath(path);
  return pages.find(page => page.path === normalized || page.aliases?.includes(normalized)) || pages[0];
}
export function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll("'", '&#39;');
}
export function renderPreviewHtml(html, page) {
  const url = siteOrigin + page.path;
  const image = siteOrigin + page.image;
  const alt = `${page.label}: ${page.headline}`;
  const tags = [
    ['name', 'description', page.description], ['property', 'og:type', page.type || 'website'],
    ['property', 'og:site_name', 'JimWashkau.com'], ['property', 'og:title', page.title],
    ['property', 'og:description', page.description], ['property', 'og:url', url],
    ['property', 'og:image', image], ['property', 'og:image:secure_url', image],
    ['property', 'og:image:type', 'image/png'], ['property', 'og:image:width', '1200'], ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', alt], ['name', 'twitter:card', 'summary_large_image'], ['name', 'twitter:site', '@JimWashkau'],
    ['name', 'twitter:title', page.title], ['name', 'twitter:description', page.description],     ['name', 'twitter:image', image], ['name', 'twitter:image:alt', alt],
  ];
  if (page.robots) tags.push(['name', 'robots', page.robots]);
  const clean = html.replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<link\b[^>]*rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<meta\b[^>]*name="robots"[^>]*>\s*/gi, '')
    .replace(/<meta\b[^>]*(?:name|property)="(?:description|og:[^"]+|twitter:[^"]+)"[^>]*>\s*/gi, '');
  const head = `<title>${escapeHtml(page.title)}</title>\n<link rel="canonical" href="${escapeHtml(url)}" />\n` + tags.map(([attribute,key,value]) => `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`).join('\n');
  const headHtml = extrasHead(page);
  let next = clean.replace('</head>', `${head}${headHtml ? `\n${headHtml}` : ''}\n</head>`);
  const rootHtml = extrasRoot(page);
  if (rootHtml) {
    const token = '<div id="root"></div>';
    if (!next.includes(token)) throw new Error(`Preview root placeholder missing for ${page.path}`);
    next = next.replace(token, `<div id="root">${rootHtml}</div>`);
  }
  return next;
}
function extrasHead(page) {
  return page.headHtml || '';
}
function extrasRoot(page) {
  return page.rootHtml || '';
}
