import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'day' | 'night';

const readTheme = (): Theme =>
  document.documentElement.dataset.theme === 'night' ? 'night' : 'day';

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => readTheme());

  useEffect(() => {
    const isNight = theme === 'night';
    if (isNight) {
      document.documentElement.dataset.theme = 'night';
    } else {
      delete document.documentElement.dataset.theme;
    }

    try {
      localStorage.setItem('mtlsplat_theme_v2', isNight ? 'night' : 'day');
    } catch {
      /* The visual mode still works when storage is unavailable. */
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isNight ? '#0b0b0b' : '#ffffff');
  }, [theme]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === 'mtlsplat_theme_v2') {
        setTheme(event.newValue === 'night' ? 'night' : 'day');
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const isNight = theme === 'night';

  return (
    <button
      type="button"
      onClick={() => setTheme(isNight ? 'day' : 'night')}
      aria-label={isNight ? 'Activer le mode jour' : 'Activer le mode nuit'}
      aria-pressed={isNight}
      title={isNight ? 'Mode jour' : 'Mode nuit'}
      className="theme-toggle fixed bottom-4 right-4 z-40 flex h-10 w-10 items-center justify-center gap-2 border border-black bg-white text-black shadow-[3px_3px_0px_#000000] font-mono text-[10px] uppercase tracking-[0.12em] transition-colors hover:bg-black hover:text-white sm:h-auto sm:w-auto sm:px-3 sm:py-2"
    >
      {isNight ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
      <span className="hidden sm:inline">{isNight ? 'Jour' : 'Nuit'}</span>
    </button>
  );
};
