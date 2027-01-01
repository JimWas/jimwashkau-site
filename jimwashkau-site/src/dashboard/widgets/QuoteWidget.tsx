import { useState } from 'react';

const QUOTES = [
  { text: 'Simplicity is about subtracting the obvious and adding the meaningful.', author: 'John Maeda' },
  { text: 'Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away.', author: 'Antoine de Saint-Exupery' },
  { text: 'Make it work, make it right, make it fast.', author: 'Kent Beck' },
  { text: 'Attention is the rarest and purest form of generosity.', author: 'Simone Weil' },
  { text: 'Well begun is half done.', author: 'Aristotle' },
  { text: 'The best way to predict the future is to invent it.', author: 'Alan Kay' },
  { text: 'Less, but better.', author: 'Dieter Rams' },
];

export default function QuoteWidget({ refreshKey }: { refreshKey: number }) {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86_400_000,
  );
  const [offset] = useState(0);
  const item = QUOTES[(dayOfYear + refreshKey + offset) % QUOTES.length];

  return (
    <blockquote className="space-y-2">
      <p className="text-xs leading-relaxed text-zinc-700 italic dark:text-zinc-300">
        “{item.text}”
      </p>
      <footer className="text-[11px] font-medium text-zinc-400">— {item.author}</footer>
    </blockquote>
  );
}
