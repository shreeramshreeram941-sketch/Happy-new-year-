'use client';

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Lang, UI_COPY } from '@/lib/i18n';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof UI_COPY)['en'];
  localizeHref: (subPath: string) => string;
}

const STORAGE_KEY = 'utsav2027_lang';
const LANG_EVENT = 'utsav2027_lang_change';

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: UI_COPY.en,
  localizeHref: (p) => `/en${p}`,
});

function subscribeLang(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getClientLangSnapshot(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'hi' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

function getServerLangSnapshot(): Lang {
  return 'en';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const storedLang = useSyncExternalStore(
    subscribeLang,
    getClientLangSnapshot,
    getServerLangSnapshot
  );

  const routeLang: Lang | null =
    pathname === '/hi' || pathname.startsWith('/hi/')
      ? 'hi'
      : pathname === '/en' || pathname.startsWith('/en/')
        ? 'en'
        : null;

  const lang: Lang = routeLang ?? storedLang;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback(
    (next: Lang) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
        window.dispatchEvent(new Event(LANG_EVENT));
      } catch {
        // Ignore storage access errors
      }

      if (!pathname || pathname === '/' || pathname === '/en' || pathname === '/hi') {
        router.push(`/${next}`);
        return;
      }

      if (pathname.startsWith('/en/') || pathname.startsWith('/hi/')) {
        router.push(`/${next}${pathname.slice(3)}`);
        return;
      }

      router.push(`/${next}${pathname}`);
    },
    [pathname, router]
  );

  const localizeHref = useCallback(
    (subPath: string) => {
      if (!subPath || subPath === '/') {
        return `/${lang}`;
      }
      if (subPath.startsWith('#')) {
        return `/${lang}${subPath}`;
      }
      const clean = subPath.startsWith('/') ? subPath : `/${subPath}`;
      return `/${lang}${clean}`;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: UI_COPY[lang], localizeHref }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
