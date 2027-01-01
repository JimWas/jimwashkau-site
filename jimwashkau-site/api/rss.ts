import type { VercelRequest, VercelResponse } from '@vercel/node';

interface ParsedItem {
  title: string;
  link: string;
  pubDate: string;
  domain: string;
}

function decodeEntities(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, '')
    .trim();
}

function extractTag(block: string, tag: string): string {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? decodeEntities(match[1]) : '';
}

function extractAtomLink(block: string): string {
  const hrefMatch = block.match(/<link[^>]+href=["']([^"']+)["'][^>]*>/i);
  if (hrefMatch) return hrefMatch[1];
  return extractTag(block, 'link');
}

function getDomain(urlStr: string): string {
  try {
    return new URL(urlStr).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
  const limit = Math.min(20, Math.max(1, Number(req.query.limit ?? 8) || 8));

  if (!rawUrl) {
    return res.status(400).json({ error: 'Missing url parameter' });
  }

  let target: URL;
  try {
    target = new URL(rawUrl);
    if (target.protocol !== 'http:' && target.protocol !== 'https:') {
      return res.status(400).json({ error: 'Invalid protocol' });
    }
    const host = target.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.startsWith('192.168.') ||
      host.startsWith('10.') ||
      host.endsWith('.local')
    ) {
      return res.status(400).json({ error: 'Forbidden host' });
    }
  } catch {
    return res.status(400).json({ error: 'Invalid URL' });
  }

  try {
    const upstream = await fetch(target.toString(), {
      headers: {
        'User-Agent': 'JimWashkau-Dashboard/1.0',
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml',
      },
    });

    if (!upstream.ok) {
      return res.status(502).json({ error: `Upstream returned ${upstream.status}` });
    }

    const xml = await upstream.text();
    const items: ParsedItem[] = [];

    const rssMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
    for (const block of rssMatches.slice(0, limit)) {
      const title = extractTag(block, 'title');
      const link = extractTag(block, 'link');
      const pubDate = extractTag(block, 'pubDate') || extractTag(block, 'dc:date');
      if (title && link) {
        items.push({ title, link, pubDate, domain: getDomain(link) });
      }
    }

    if (items.length === 0) {
      const atomMatches = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
      for (const block of atomMatches.slice(0, limit)) {
        const title = extractTag(block, 'title');
        const link = extractAtomLink(block);
        const pubDate = extractTag(block, 'updated') || extractTag(block, 'published');
        if (title && link) {
          items.push({ title, link, pubDate, domain: getDomain(link) });
        }
      }
    }

    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    return res.status(200).json({ items });
  } catch {
    return res.status(500).json({ error: 'Failed to fetch feed' });
  }
}
