'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

export function CookieBanner() {
  const { t, localizeHref } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const choice = window.localStorage.getItem('utsav2027_cookie_consent');
      if (!choice) {
        const timer = window.setTimeout(() => setVisible(true), 1200);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleConsent = (level: 'all' | 'essential') => {
    try {
      window.localStorage.setItem('utsav2027_cookie_consent', level);
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie Preferences"
      className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-4xl rounded-xl border border-zinc-800 bg-[#121217]/95 p-3.5 shadow-xl backdrop-blur-md sm:bottom-4 sm:p-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-zinc-300">
          {t.cookieBanner.message}{' '}
          <Link href={localizeHref('/cookies')} className="text-amber-400 underline underline-offset-2">
            {t.cookieBanner.learnMore}
          </Link>
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleConsent('essential')}
            className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-zinc-500 whitespace-nowrap shrink-0"
          >
            {t.cookieBanner.essential}
          </button>
          <button
            type="button"
            onClick={() => handleConsent('all')}
            className="rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-400 whitespace-nowrap shrink-0"
          >
            {t.cookieBanner.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
