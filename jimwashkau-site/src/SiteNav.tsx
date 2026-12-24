import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

type NavKind = 'spa' | 'page' | 'hash';

type NavLink = {
  href: string;
  label: string;
  kind: NavKind;
};

const PRIMARY_LINKS: NavLink[] = [
  { href: '/radio', label: 'RADIO', kind: 'page' },
  { href: '/bb8', label: 'BB-8', kind: 'page' },
  { href: '#mission', label: 'THE MISSION', kind: 'hash' },
  { href: '#capabilities', label: 'CAPABILITIES', kind: 'hash' },
  { href: '/apps', label: 'SOFTWARE', kind: 'spa' },
];

const TOOL_LINKS: NavLink[] = [
  { href: '/markup', label: 'SNAPMARK', kind: 'spa' },
  { href: '/flagview', label: 'FLAGVIEW', kind: 'spa' },
  { href: '/pdf-signature', label: 'PDF SIGNATURE', kind: 'spa' },
  { href: '/suno-mp3', label: 'SUNO MP3', kind: 'spa' },
  { href: '/spark-play', label: 'SPARK & PLAY', kind: 'spa' },
  { href: '/RapidMorseCode/', label: 'RAPID MORSE', kind: 'page' },
];

const AFTER_TOOL_LINKS: NavLink[] = [
  { href: '/mars-relay', label: 'MARSRELAY', kind: 'spa' },
  { href: '/love-signal', label: 'LOVE SIGNAL', kind: 'spa' },
  { href: '/wow-politics', label: 'WOW POLITICS', kind: 'spa' },
  { href: '/blog', label: 'BLOG', kind: 'spa' },
  { href: '/writing', label: 'WRITING', kind: 'spa' },
  { href: '#log', label: 'MISSION LOG', kind: 'hash' },
];

const TOOL_PATHS = new Set([
  '/markup',
  '/flagview',
  '/pdf-signature',
  '/suno-mp3',
  '/spark-play',
  '/spark',
  '/date-night',
  '/icebreakers',
  '/rapidmorsecode',
]);

function isUnmodifiedPrimaryClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function navigateSpa(href: string) {
  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}

function isCurrentPath(currentPath: string, href: string) {
  const path = currentPath.replace(/\/+$/, '') || '/';
  const target = href.replace(/\/+$/, '') || '/';
  if (target === '/spark-play') {
    return ['/spark-play', '/spark', '/date-night', '/icebreakers'].includes(path);
  }
  return path.toLowerCase() === target.toLowerCase();
}

function NavAnchor({
  link,
  currentPath,
  className,
  onNavigate,
}: {
  link: NavLink;
  currentPath: string;
  className: string;
  onNavigate?: () => void;
}) {
  const current = link.kind !== 'hash' && isCurrentPath(currentPath, link.href);
  return (
    <a
      href={link.href}
      aria-current={current ? 'page' : undefined}
      onClick={(event) => {
        if (link.kind === 'spa' && isUnmodifiedPrimaryClick(event)) {
          event.preventDefault();
          navigateSpa(link.href);
        }
        onNavigate?.();
      }}
      className={`${className}${current ? ' text-brand' : ''}`}
    >
      {link.label}
    </a>
  );
}

export default function SiteNav({ currentPath }: { currentPath: string }) {
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);
  const toolsButtonRef = useRef<HTMLButtonElement>(null);
  const mobileId = useId();
  const toolsId = useId();
  const toolsCurrent = TOOL_PATHS.has((currentPath.replace(/\/+$/, '') || '/').toLowerCase());

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setToolsOpen((open) => {
          if (open) toolsButtonRef.current?.focus();
          return false;
        });
        setMobileOpen(false);
      }
    };
    const onPointer = (event: globalThis.MouseEvent) => {
      if (!toolsRef.current?.contains(event.target as Node)) setToolsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onPointer);
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia('(min-width: 1280px)').matches) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMenus = () => {
    setToolsOpen(false);
    setMobileOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between gap-4">
        <div className="shrink-0 whitespace-nowrap text-xl font-bold uppercase">
          JimWashkau<span className="text-brand">.com</span>
        </div>

        <div className="hidden xl:flex shrink-0 items-center gap-4 whitespace-nowrap text-xs font-medium tracking-normal">
          {PRIMARY_LINKS.map((link) => (
            <NavAnchor
              key={link.href}
              link={link}
              currentPath={currentPath}
              className="hover:text-brand transition-colors"
            />
          ))}

          <div className="relative" ref={toolsRef}>
            <button
              ref={toolsButtonRef}
              type="button"
              aria-expanded={toolsOpen}
              aria-controls={toolsId}
              onClick={() => setToolsOpen((open) => !open)}
              className={`inline-flex items-center gap-1 hover:text-brand transition-colors ${
                toolsCurrent || toolsOpen ? 'text-brand' : ''
              }`}
            >
              TOOLS
              <ChevronDown size={12} className={`transition-transform ${toolsOpen ? 'rotate-180' : ''}`} />
            </button>
            {toolsOpen ? (
              <div
                id={toolsId}
                className="absolute left-0 top-full mt-3 min-w-48 border border-white/10 bg-black/95 py-2 shadow-2xl"
              >
                {TOOL_LINKS.map((link) => (
                  <NavAnchor
                    key={link.href}
                    link={link}
                    currentPath={currentPath}
                    className="block px-4 py-2 hover:text-brand hover:bg-white/5 transition-colors"
                    onNavigate={closeMenus}
                  />
                ))}
              </div>
            ) : null}
          </div>

          {AFTER_TOOL_LINKS.map((link) => (
            <NavAnchor
              key={link.href}
              link={link}
              currentPath={currentPath}
              className="hover:text-brand transition-colors"
            />
          ))}
          <a
            href="#contact"
            className="px-4 py-2 border border-white hover:bg-white hover:text-black transition-all duration-300"
          >
            CONTACT
          </a>
        </div>

        <button
          type="button"
          className="xl:hidden inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white hover:border-brand hover:text-brand transition-colors"
          aria-expanded={mobileOpen}
          aria-controls={mobileId}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen ? (
        <div
          id={mobileId}
          className="xl:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/10 bg-black/95 px-6 py-5"
        >
          <div className="flex flex-col gap-3 text-xs font-medium tracking-normal">
            {[...PRIMARY_LINKS].map((link) => (
              <NavAnchor
                key={link.href}
                link={link}
                currentPath={currentPath}
                className="py-1 hover:text-brand transition-colors"
                onNavigate={closeMenus}
              />
            ))}
            <div className="pt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-500">Tools</div>
            {TOOL_LINKS.map((link) => (
              <NavAnchor
                key={link.href}
                link={link}
                currentPath={currentPath}
                className="py-1 hover:text-brand transition-colors"
                onNavigate={closeMenus}
              />
            ))}
            {AFTER_TOOL_LINKS.map((link) => (
              <NavAnchor
                key={link.href}
                link={link}
                currentPath={currentPath}
                className="py-1 hover:text-brand transition-colors"
                onNavigate={closeMenus}
              />
            ))}
            <a
              href="#contact"
              onClick={closeMenus}
              className="mt-2 inline-flex w-fit px-4 py-2 border border-white hover:bg-white hover:text-black transition-all duration-300"
            >
              CONTACT
            </a>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
