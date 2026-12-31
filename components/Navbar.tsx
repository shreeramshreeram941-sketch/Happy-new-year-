'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { SITE_CONFIG } from '@/lib/i18n';

export function Navbar() {
  const { t, localizeHref } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090B]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single Brand Lockup with Emblem Logo */}
        <Link
          href={localizeHref('/')}
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded sm:text-xl"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-zinc-950"
          >
            <Sparkles className="h-4 w-4" />
          </span>
          <span>{SITE_CONFIG.brandName}</span>
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          <Link
            href={localizeHref('/#countdown')}
            className="hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.countdown}
          </Link>
          <Link
            href={localizeHref('/#studio')}
            className="hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.cardMaker}
          </Link>
          <Link
            href={localizeHref('/#studio')}
            className="hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.wishes}
          </Link>
          <Link
            href={localizeHref('/#world')}
            className="hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.world}
          </Link>
          <Link
            href={localizeHref('/faq')}
            className="hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.faq}
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={localizeHref('/#studio')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            {t.nav.cta}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 text-zinc-200 hover:bg-zinc-900 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-800 bg-[#09090B] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium text-zinc-300">
            <Link href={localizeHref('/#countdown')} onClick={() => setMobileOpen(false)} className="py-2 hover:text-amber-400">
              {t.nav.countdown}
            </Link>
            <Link href={localizeHref('/#studio')} onClick={() => setMobileOpen(false)} className="py-2 hover:text-amber-400">
              {t.nav.cardMaker}
            </Link>
            <Link href={localizeHref('/#studio')} onClick={() => setMobileOpen(false)} className="py-2 hover:text-amber-400">
              {t.nav.wishes}
            </Link>
            <Link href={localizeHref('/#world')} onClick={() => setMobileOpen(false)} className="py-2 hover:text-amber-400">
              {t.nav.world}
            </Link>
            <Link href={localizeHref('/faq')} onClick={() => setMobileOpen(false)} className="py-2 hover:text-amber-400">
              {t.nav.faq}
            </Link>
            <Link
              href={localizeHref('/#studio')}
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950"
            >
              {t.nav.cta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
