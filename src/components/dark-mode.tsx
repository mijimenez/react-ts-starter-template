import { MoonIcon, SunIcon } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

import Button from './ui/button';

function getThemeString(isDark: boolean) {
  return isDark ? 'dark' : 'light';
}

function checkDarkMode(): boolean {
  if (typeof window === 'undefined' || !('localStorage' in window)) {
    return false;
  }

  return (
    localStorage.theme === 'dark' ||
    (!('theme' in localStorage) &&
      window.matchMedia('(prefers-color-scheme: dark)').matches)
  );
}

export default function DarkMode() {
  const [isDark, setIsDark] = useState(() => checkDarkMode());

  const toggleMode = useCallback((): void => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        if (typeof window !== 'undefined' && 'localStorage' in window) {
          localStorage.theme = getThemeString(next);
        }
      } catch (e) {
        // ignore storage write errors
      }

      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }

      return next;
    });
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <Button
      className="rounded-full bg-transparent p-2 outline-0 dark:bg-transparent"
      onClick={toggleMode}
    >
      {isDark ? (
        <MoonIcon data-testid="moon-icon" size={24} />
      ) : (
        <SunIcon data-testid="sun-icon" size={24} />
      )}
    </Button>
  );
}
