'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';
import { FAQ_ITEMS } from '@/lib/i18n';

export function FaqClient() {
  const { lang, setLang, localizeHref } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex min-h-screen flex-col bg-[#09090B] text-zinc-50">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <Link
            href={localizeHref('/')}
            className="inline-flex items-center gap-2 text-xs font-medium text-amber-400 hover:text-amber-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'hi' ? 'होम पेज पर लौटें' : 'Back to Home'}</span>
          </Link>

          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-900 p-1"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                lang === 'en' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-300'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                lang === 'hi' ? 'bg-amber-500 text-zinc-950' : 'text-zinc-300'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        <header className="mb-10">
          <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            {lang === 'hi'
              ? 'अक्सर पूछे जाने वाले सवाल (FAQ)'
              : 'Frequently Asked Questions'}
          </h1>
          <p className="mt-3 text-base text-zinc-300">
            {lang === 'hi'
              ? 'नव वर्ष 2027 काउंटडाउन, फोटो कार्ड मेकर, WhatsApp शेयरिंग और गोपनीयता से जुड़े सभी उत्तर।'
              : 'Everything you need to know about our New Year 2027 countdown, photo greeting card maker, WhatsApp sharing, and privacy.'}
          </p>
        </header>

        <div className="space-y-4">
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
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-zinc-100">
                    {lang === 'hi' ? item.qHi : item.qEn}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
                      isOpen ? 'rotate-180 text-amber-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-zinc-800/80 px-6 py-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {lang === 'hi' ? item.aHi : item.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
