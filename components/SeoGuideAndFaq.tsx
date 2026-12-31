'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { FAQ_ITEMS } from '@/lib/i18n';

export function SeoGuideAndFaq() {
  const { lang, t, localizeHref } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-zinc-800/80 bg-[#0B0B0F]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12">
        {/* SEO Bilingual Narrative Column */}
        <div className="lg:col-span-5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            {t.seoGuide.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {t.seoGuide.p1}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            {t.seoGuide.p2}
          </p>

          {/* Clean unboxed keyword links separated by middle dot */}
          <div className="mt-6 border-t border-zinc-800/80 pt-5">
            <h3 className="text-xs font-semibold text-zinc-300">
              {t.seoGuide.popularKeywordsLabel}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              {t.seoGuide.popularKeywords.map((kw, idx) => (
                <span key={kw}>
                  <Link
                    href={localizeHref('/#studio')}
                    className="hover:text-amber-400 hover:underline underline-offset-2"
                  >
                    {kw}
                  </Link>
                  {idx < t.seoGuide.popularKeywords.length - 1 && (
                    <span aria-hidden="true" className="mx-2 text-zinc-600">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>

          <div className="mt-6">
            <Link
              href={localizeHref('/faq')}
              className="inline-flex items-center gap-2 text-sm font-medium text-amber-400 hover:text-amber-300 hover:underline underline-offset-4"
            >
              <span>{lang === 'hi' ? 'सभी सवाल-जवाब पढ़ें' : 'View Full FAQ & Guide'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Interactive FAQ Accordion Column */}
        <div className="space-y-3 lg:col-span-7">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.qEn}
                className="rounded-xl border border-zinc-800 bg-[#121217]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-zinc-100 sm:text-base">
                    {lang === 'hi' ? item.qHi : item.qEn}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
                      isOpen ? 'rotate-180 text-amber-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-zinc-800/80 px-5 py-4 text-sm leading-relaxed text-zinc-300">
                    {lang === 'hi' ? item.aHi : item.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
