import { useEffect, useState, type MouseEvent } from 'react';
import type { PageRoute } from '../App';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (path: PageRoute) => (e: MouseEvent<HTMLAnchorElement>) => void;
}

const NAV_ITEMS: { path: PageRoute; label: string }[] = [
  { path: '/research', label: 'Research' },
  { path: '/projects', label: 'Projects' },
  { path: '/publications', label: 'Publications' },
  { path: '/teaching', label: 'Teaching' },
  { path: '/awards', label: 'Awards' },
  { path: '/contact', label: 'Contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--rule)] bg-[var(--bg)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-[var(--bg)] focus:px-3 focus:py-2 focus:text-[15px] focus:text-[var(--accent)] focus:underline"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-8">
        <a
          href="/"
          onClick={(e) => {
            setMenuOpen(false);
            onNavigate('/')(e);
          }}
          aria-current={currentRoute === '/' ? 'page' : undefined}
          className="inline-flex min-h-[44px] shrink-0 items-center text-[16px] font-medium tracking-[-0.01em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
        >
          Prof. Amit Kumar
        </a>

        <div className="flex items-center gap-2 sm:gap-5">
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={onNavigate(item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[44px] items-center text-[15px] font-normal transition-colors ${
                    active
                      ? 'text-[var(--accent)] underline decoration-[var(--accent)] decoration-1 underline-offset-[6px]'
                      : 'text-[var(--muted)] hover:text-[var(--accent)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            className="label-mono inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-end px-2 transition-colors hover:text-[var(--accent)] md:hidden"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[var(--rule)] bg-[var(--bg)] md:hidden"
        >
          <div className="mx-auto flex max-w-[1120px] flex-col divide-y divide-[var(--rule)] px-4 sm:px-8">
            <a
              href="/"
              onClick={(e) => {
                setMenuOpen(false);
                onNavigate('/')(e);
              }}
              aria-current={currentRoute === '/' ? 'page' : undefined}
              className={`flex min-h-[48px] items-center text-[16px] font-normal transition-colors ${
                currentRoute === '/'
                  ? 'text-[var(--accent)] underline underline-offset-4'
                  : 'text-[var(--ink)] hover:text-[var(--accent)]'
              }`}
            >
              Home
            </a>
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    setMenuOpen(false);
                    onNavigate(item.path)(e);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[48px] items-center text-[16px] font-normal transition-colors ${
                    active
                      ? 'text-[var(--accent)] underline underline-offset-4'
                      : 'text-[var(--ink)] hover:text-[var(--accent)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
