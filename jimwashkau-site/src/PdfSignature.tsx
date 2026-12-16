import { useState } from 'react';
import { ArrowLeft, Maximize2 } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

export default function PdfSignature() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#0a0c10] font-sans text-white">
      <Analytics />

      <header className="z-10 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-black px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="/"
            className="group flex min-w-0 items-center gap-2 text-sm font-bold uppercase tracking-tighter sm:text-base"
          >
            <ArrowLeft size={14} className="shrink-0 text-zinc-600 transition-colors group-hover:text-brand" />
            <span className="truncate">
              JimWashkau<span className="text-brand">.com</span>
            </span>
          </a>
          <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
          <span className="hidden items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400 sm:flex">
            PDF Signature
            <span className="text-zinc-700">/</span>
            <span className="text-brand">Client-side</span>
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600 lg:inline">
            Instant client-side PDF signatures
          </span>
          <a
            href="/pdf-signature/tool.html"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open PDF Instant Signature Tool full screen"
            className="inline-flex h-9 items-center gap-2 border border-white/15 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Maximize2 size={12} aria-hidden="true" />
            <span className="hidden sm:inline">Open full screen</span>
            <span className="sm:hidden">Full</span>
          </a>
        </div>
      </header>

      <div className="relative min-h-0 flex-1 bg-[#f1f5f9]">
        {!loaded ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0a0c10]">
            <div className="h-px w-24 overflow-hidden bg-white/10">
              <div className="h-px w-1/2 animate-pulse bg-brand" />
            </div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-500">
              Loading signature workspace
            </p>
          </div>
        ) : null}
        <iframe
          src="/pdf-signature/tool.html"
          title="PDF Instant Signature Tool — type and sign a PDF in cursive"
          className="absolute inset-0 h-full w-full border-0"
          allow="fullscreen"
          onLoad={() => setLoaded(true)}
        />
      </div>
    </div>
  );
}
