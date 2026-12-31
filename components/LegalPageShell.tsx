'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useLanguage } from '@/components/LanguageProvider';

interface LegalSection {
  headingEn: string;
  headingHi: string;
  bodyEn: string[];
  bodyHi: string[];
}

interface LegalPageShellProps {
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  updatedAt: string;
  sections: LegalSection[];
}

export function LegalPageShell({
  titleEn,
  titleHi,
  subtitleEn,
  subtitleHi,
  updatedAt,
  sections,
}: LegalPageShellProps) {
  const { lang, setLang, localizeHref } = useLanguage();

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
          <p className="text-xs text-zinc-500">
            {lang === 'hi' ? 'अंतिम अपडेट:' : 'Last Updated:'} {updatedAt}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            {lang === 'hi' ? titleHi : titleEn}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-300">
            {lang === 'hi' ? subtitleHi : subtitleEn}
          </p>
        </header>

        <div className="space-y-8">
          {sections.map((section) => (
            <section
              key={section.headingEn}
              className="rounded-xl border border-zinc-800 bg-[#121217] p-6"
            >
              <h2 className="font-display text-xl font-semibold text-zinc-100">
                {lang === 'hi' ? section.headingHi : section.headingEn}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {(lang === 'hi' ? section.bodyHi : section.bodyEn).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
