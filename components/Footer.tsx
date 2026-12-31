'use client';

import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { SITE_CONFIG } from '@/lib/i18n';

export function Footer() {
  const { t, localizeHref } = useLanguage();

  return (
    <footer className="border-t border-zinc-800 bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href={localizeHref('/')}
              className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-zinc-50"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-zinc-950"
              >
                <Sparkles className="h-4 w-4" />
              </span>
              <span>{SITE_CONFIG.brandName}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              {t.footer.tagline}
            </p>
            <p className="mt-3 text-xs text-zinc-500">
              www.happynewyear.pdftara.com · {SITE_CONFIG.contactEmail}
            </p>
            <div className="mt-3 flex items-center gap-3 text-xs text-zinc-400">
              <Link href="/en" className="hover:text-amber-400 hover:underline underline-offset-2">
                English (/en)
              </Link>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <Link href="/hi" className="hover:text-amber-400 hover:underline underline-offset-2">
                हिन्दी (/hi)
              </Link>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-zinc-400">
              {t.footer.toolsTitle}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
              <li>
                <Link href={localizeHref('/#countdown')} className="hover:text-amber-400 transition-colors">
                  {t.nav.countdown}
                </Link>
              </li>
              <li>
                <Link href={localizeHref('/#studio')} className="hover:text-amber-400 transition-colors">
                  {t.nav.cardMaker}
                </Link>
              </li>
              <li>
                <Link href={localizeHref('/#studio')} className="hover:text-amber-400 transition-colors">
                  {t.nav.wishes}
                </Link>
              </li>
              <li>
                <Link href={localizeHref('/#world')} className="hover:text-amber-400 transition-colors">
                  {t.nav.world}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-zinc-400">
              {t.footer.legalTitle}
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2.5 text-sm text-zinc-300">
              <li>
                <Link href={localizeHref('/about')} className="hover:text-amber-400 transition-colors">
                  {t.footer.links.about}
                </Link>
              </li>
              <li>
                <Link href={localizeHref('/faq')} className="hover:text-amber-400 transition-colors">
                  {t.footer.links.faq}
                </Link>
              </li>
              <li>
                <Link href={localizeHref('/privacy-policy')} className="hover:text-amber-400 transition-colors">
                  {t.footer.links.privacy}
                </Link>
              </li>
              <li>
                <Link href={localizeHref('/terms')} className="hover:text-amber-400 transition-colors">
                  {t.footer.links.terms}
                </Link>
              </li>
              <li>
                <Link href={localizeHref('/cookies')} className="hover:text-amber-400 transition-colors">
                  {t.footer.links.cookies}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
