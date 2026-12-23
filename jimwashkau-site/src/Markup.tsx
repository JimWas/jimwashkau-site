import { useEffect, useState } from 'react';

const TOOL_URL = '/markup/tool.html';

export default function Markup() {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    fetch(TOOL_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`SnapMark failed to load (${response.status})`);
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
          SnapMark could not load.{' '}
          <a className="text-sky-400 underline" href={TOOL_URL}>
            Open the annotator
          </a>
        </p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 text-sm text-zinc-400">
      Loading SnapMark…
    </main>
  );
}
