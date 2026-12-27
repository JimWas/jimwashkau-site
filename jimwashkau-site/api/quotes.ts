import type { VercelRequest, VercelResponse } from '@vercel/node';

interface QuoteResult {
  symbol: string;
  price: number;
  changePercent: number;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const raw = typeof req.query.symbols === 'string' ? req.query.symbols : 'SPY,AAPL,BTC-USD';
  const symbols = raw
    .split(',')
    .map((s) => s.trim().toUpperCase())
    .filter((s) => /^[A-Z0-9.\-^]{1,12}$/.test(s))
    .slice(0, 10);

  if (symbols.length === 0) {
    return res.status(400).json({ error: 'No valid symbols' });
  }

  const results: QuoteResult[] = [];

  await Promise.all(
    symbols.map(async (symbol) => {
      try {
        const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
          symbol,
        )}?interval=1d&range=2d`;
        const upstream = await fetch(url, {
          headers: { 'User-Agent': 'JimWashkau-Dashboard/1.0' },
        });
        if (!upstream.ok) return;
        const json = await upstream.json();
        const meta = json?.chart?.result?.[0]?.meta;
        const price = Number(meta?.regularMarketPrice);
        const prevClose = Number(meta?.chartPreviousClose ?? meta?.previousClose);
        if (!Number.isFinite(price)) return;
        const changePercent =
          Number.isFinite(prevClose) && prevClose > 0
            ? ((price - prevClose) / prevClose) * 100
            : 0;
        results.push({ symbol, price, changePercent });
      } catch {
        // Skip failed symbol
      }
    }),
  );

  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=120');
  return res.status(200).json({ quotes: results });
}
