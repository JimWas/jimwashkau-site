import { useEffect, useState } from 'react';

const GAME_URL = '/ChezCuriosity/game.html';

export default function ChezCuriosity() {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch(GAME_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Chez Curiosity failed to load (${response.status})`);
        return response.text();
      })
      .then((html) => {
        document.open();
        document.write(html);
        document.close();
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setFailed(true);
      });

    return () => controller.abort();
  }, []);

  if (failed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-center text-zinc-100">
        <p>
          Chez Curiosity could not load.{' '}
          <a className="text-sky-400 underline" href={GAME_URL}>
            Open the game
          </a>
        </p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 text-sm text-zinc-400">
      Loading Chez Curiosity…
    </main>
  );
}
