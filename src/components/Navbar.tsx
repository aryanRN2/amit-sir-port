import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../types';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
  { id: 'publications', label: 'Publications' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'awards', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--rule)] bg-[var(--bg)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-3 focus:z-50 focus:bg-[var(--bg)] focus:px-3 focus:py-2 focus:text-[15px] focus:text-[var(--accent)] focus:underline"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="shrink-0 text-[16px] font-medium tracking-[-0.01em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
        >
          Prof. Amit Kumar
        </a>

        <div className="flex items-center gap-2 sm:gap-5">
          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? 'location' : undefined}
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
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            className="label-mono inline-flex min-h-[44px] cursor-pointer items-center px-2 transition-colors hover:text-[var(--accent)] md:hidden"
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
          <div className="mx-auto flex max-w-[1120px] flex-col divide-y divide-[var(--rule)] px-5 sm:px-8">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'location' : undefined}
                  className={`flex min-h-[44px] items-center text-[16px] font-normal transition-colors ${
                    active ? 'text-[var(--accent)] underline underline-offset-4' : 'text-[var(--ink)] hover:text-[var(--accent)]'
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
