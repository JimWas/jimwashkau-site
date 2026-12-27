import { useCallback, useEffect, useState } from 'react';
import type { WidgetInstance } from '../types';

interface Quote {
  symbol: string;
  price: number;
  changePercent: number;
}

export default function StocksWidget({
  widget,
  refreshKey,
}: {
  widget: WidgetInstance;
  refreshKey: number;
}) {
  const symbols = (widget.settings.symbols as string[]) || ['SPY', 'AAPL', 'BTC-USD'];
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchQuotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/quotes?symbols=${encodeURIComponent(symbols.join(','))}`);
      if (!res.ok) throw new Error('Quotes unavailable');
      const json = await res.json();
      setQuotes(Array.isArray(json.quotes) ? json.quotes : []);
    } catch {
      setError('Could not load quotes');
    } finally {
      setLoading(false);
    }
  }, [symbols]);

  useEffect(() => {
    void fetchQuotes();
  }, [fetchQuotes, refreshKey]);

  if (loading && quotes.length === 0) {
    return <div className="text-xs text-zinc-400">Loading watchlist...</div>;
  }

  if (error && quotes.length === 0) {
    return <div className="text-xs text-red-500">{error}</div>;
  }

  return (
    <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
      {quotes.map((q) => {
        const up = q.changePercent >= 0;
        return (
          <div key={q.symbol} className="flex items-center justify-between py-1.5 text-xs">
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">{q.symbol}</span>
            <div className="flex items-center gap-3 tabular-nums">
              <span className="text-zinc-900 dark:text-zinc-100">
                ${q.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span
                className={`w-14 text-right font-medium ${
                  up ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'
                }`}
              >
                {up ? '+' : ''}
                {q.changePercent.toFixed(2)}%
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
