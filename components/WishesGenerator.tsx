'use client';

import { useMemo, useState } from 'react';
import { RefreshCw, Copy, Check, Share2 } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { WISHES_BANK, WishCategory } from '@/lib/i18n';

const CATEGORIES: WishCategory[] = ['love', 'family', 'friends', 'business', 'shayari'];

export function WishesGenerator() {
  const { lang, t } = useLanguage();
  const [category, setCategory] = useState<WishCategory>('love');
  const [wishLangFilter, setWishLangFilter] = useState<'all' | 'en' | 'hi'>('all');
  const [recipient, setRecipient] = useState('');
  const [sender, setSender] = useState('');
  const [wishIndex, setWishIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredWishes = useMemo(() => {
    return WISHES_BANK.filter((item) => {
      const catMatch = item.category === category;
      const langMatch = wishLangFilter === 'all' ? true : item.lang === wishLangFilter;
      return catMatch && langMatch;
    });
  }, [category, wishLangFilter]);

  const activeWish = filteredWishes[wishIndex % Math.max(1, filteredWishes.length)] || WISHES_BANK[0];

  const formatPersonalWish = (baseText: string, itemLang: 'en' | 'hi') => {
    const parts: string[] = [];
    if (recipient.trim()) {
      parts.push(itemLang === 'hi' ? `प्रिय ${recipient.trim()},` : `Dear ${recipient.trim()},`);
    }
    parts.push(baseText);
    if (sender.trim()) {
      parts.push(itemLang === 'hi' ? `— ${sender.trim()}` : `— ${sender.trim()}`);
    }
    return parts.join('\n\n');
  };

  const personalizedText = formatPersonalWish(activeWish.text, activeWish.lang);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const getWhatsAppHref = (text: string) => {
    const encoded = encodeURIComponent(`${text}\n\n✨ 2027`);
    return `https://wa.me/?text=${encoded}`;
  };

  return (
    <div className="space-y-8">
      {/* Category & Language Controls */}
      <div className="flex flex-col gap-4 border-b border-zinc-800 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Wish Categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => {
                setCategory(cat);
                setWishIndex(0);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-amber-500 text-zinc-950'
                  : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-zinc-50'
              }`}
            >
              {t.wishes.categories[cat]}
            </button>
          ))}
        </div>

        <div className="inline-flex self-start rounded-lg border border-zinc-800 bg-zinc-900 p-1">
          {(
            [
              { id: 'all', label: t.wishes.filterAll },
              { id: 'en', label: t.wishes.filterEn },
              { id: 'hi', label: t.wishes.filterHi },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setWishLangFilter(opt.id);
                setWishIndex(0);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                wishLangFilter === opt.id
                  ? 'bg-zinc-800 text-amber-400'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Personalization Inputs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="wish-recipient" className="block text-xs font-medium text-zinc-400">
            {t.wishes.recipientLabel}
          </label>
          <input
            id="wish-recipient"
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder={t.wishes.recipientPlaceholder}
            className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="wish-sender" className="block text-xs font-medium text-zinc-400">
            {t.wishes.senderLabel}
          </label>
          <input
            id="wish-sender"
            type="text"
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            placeholder={t.wishes.senderPlaceholder}
            className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Featured Generated Wish Card */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-950/90 p-6 sm:p-8">
        <div className="mb-3 flex items-center gap-2 text-xs text-zinc-400">
          <span>{t.wishes.categories[activeWish.category]}</span>
          <span aria-hidden="true">·</span>
          <span>{activeWish.lang === 'hi' ? 'हिन्दी' : 'English'}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular">
            {(wishIndex % filteredWishes.length) + 1}/{filteredWishes.length}
          </span>
        </div>

        <p className="whitespace-pre-line font-display text-xl leading-relaxed text-zinc-100 sm:text-2xl">
          {personalizedText}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-800/80">
          <button
            type="button"
            onClick={() => setWishIndex((i) => i + 1)}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>{t.wishes.shuffleBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy(personalizedText, 'featured')}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-medium text-zinc-100 transition-colors hover:border-zinc-500 whitespace-nowrap shrink-0"
          >
            {copiedId === 'featured' ? (
              <Check className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-zinc-400" />
            )}
            <span>{copiedId === 'featured' ? t.wishes.copiedBtn : t.wishes.copyBtn}</span>
          </button>

          <a
            href={getWhatsAppHref(personalizedText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-700/60 bg-emerald-950/50 px-4 py-2.5 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-900/60 whitespace-nowrap shrink-0"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{t.wishes.whatsappBtn}</span>
          </a>
        </div>
      </div>

      {/* Quick Browse List of All Matching Wishes */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredWishes.map((item) => {
          const text = formatPersonalWish(item.text, item.lang);
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#121217] p-5"
            >
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs text-zinc-500">
                  <span>{item.lang === 'hi' ? 'हिन्दी' : 'English'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'hi' ? '2027 शुभकामना' : '2027 Wish'}</span>
                </div>
                <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-200">
                  {text}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2 pt-3 border-t border-zinc-800/60">
                <button
                  type="button"
                  onClick={() => handleCopy(text, item.id)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-zinc-600 hover:text-zinc-50 whitespace-nowrap shrink-0"
                >
                  {copiedId === item.id ? (
                    <Check className="h-3 w-3 text-amber-400" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  <span>{copiedId === item.id ? t.wishes.copiedBtn : t.wishes.copyBtn}</span>
                </button>

                <a
                  href={getWhatsAppHref(text)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:border-emerald-700/60 whitespace-nowrap shrink-0"
                >
                  <Share2 className="h-3 w-3" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
