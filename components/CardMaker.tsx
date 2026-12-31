'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Download,
  Upload,
  Trash2,
  Share2,
  Bookmark,
  Link2,
  Check,
  Send,
} from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { CARD_THEMES, CardTemplatePreset, SITE_CONFIG } from '@/lib/i18n';
import { CardFormat, PhotoShape, renderGreetingCardToCanvas } from '@/lib/cardRenderer';

interface CardMakerProps {
  selectedThemeId: string;
  onSelectThemeId: (id: string) => void;
  selectedFormat: CardFormat;
  onSelectFormat: (fmt: CardFormat) => void;
  initialSender?: string;
  initialRecipient?: string;
  initialMessage?: string;
}

function TemplateMiniThumb({
  theme,
  lang,
  isSelected,
  onSelect,
}: {
  theme: CardTemplatePreset;
  lang: 'en' | 'hi';
  isSelected: boolean;
  onSelect: () => void;
}) {
  const thumbRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = thumbRef.current;
    if (!canvas) return;
    renderGreetingCardToCanvas(canvas, {
      theme,
      format: 'square',
      photoShape: 'circle',
      headline: lang === 'hi' ? theme.defaultHeadlineHi : theme.defaultHeadlineEn,
      senderName: 'PDFTara',
      recipientName: '',
      message: lang === 'hi' ? theme.defaultWishHi : theme.defaultWishEn,
      lang,
      photoImage: null,
    });
  }, [theme, lang]);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group flex flex-col rounded-xl border p-2 text-left transition-colors ${
        isSelected
          ? 'border-amber-500 bg-amber-500/10'
          : 'border-zinc-800 bg-zinc-950 hover:border-zinc-600'
      }`}
    >
      <div className="w-full overflow-hidden rounded-lg border border-zinc-800/80 bg-[#09090B]">
        <canvas ref={thumbRef} className="block h-auto w-full" />
      </div>
      <div className="mt-2 px-0.5">
        <p
          className={`truncate text-xs font-semibold ${
            isSelected ? 'text-amber-300' : 'text-zinc-200 group-hover:text-zinc-50'
          }`}
        >
          {lang === 'hi' ? theme.nameHi : theme.nameEn}
        </p>
        <p className="truncate text-[11px] text-zinc-500">
          {lang === 'hi' ? theme.badgeHi : theme.badgeEn}
        </p>
      </div>
    </button>
  );
}

export function CardMaker({
  selectedThemeId,
  onSelectThemeId,
  selectedFormat,
  onSelectFormat,
  initialSender = '',
  initialRecipient = '',
  initialMessage = '',
}: CardMakerProps) {
  const { lang, t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeTheme = CARD_THEMES.find((c) => c.id === selectedThemeId) || CARD_THEMES[0];

  const [headline, setHeadline] = useState('');
  const [senderName, setSenderName] = useState(initialSender);
  const [recipientName, setRecipientName] = useState(initialRecipient);
  const [customMessage, setCustomMessage] = useState(initialMessage);
  const [photoShape, setPhotoShape] = useState<PhotoShape>('circle');
  const [photoImage, setPhotoImage] = useState<HTMLImageElement | null>(null);
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  const effectiveHeadline =
    headline.trim() ||
    (lang === 'hi' ? activeTheme.defaultHeadlineHi : activeTheme.defaultHeadlineEn);

  const effectiveMessage =
    customMessage.trim() ||
    (lang === 'hi' ? activeTheme.defaultWishHi : activeTheme.defaultWishEn);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderGreetingCardToCanvas(canvas, {
      theme: activeTheme,
      format: selectedFormat,
      photoShape,
      headline: effectiveHeadline,
      senderName,
      recipientName,
      message: effectiveMessage,
      lang,
      photoImage,
    });
  }, [
    activeTheme,
    selectedFormat,
    photoShape,
    effectiveHeadline,
    senderName,
    recipientName,
    effectiveMessage,
    lang,
    photoImage,
  ]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') return;
      const img = new window.Image();
      img.onload = () => {
        setPhotoImage(img);
        setPhotoName(file.name);
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setPhotoImage(null);
    setPhotoName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png', 1.0);
    const link = document.createElement('a');
    link.download = `happy-new-year-2027-${activeTheme.id}-${selectedFormat}.png`;
    link.href = dataUrl;
    link.click();
  };

  const buildShareUrl = () => {
    const params = new URLSearchParams();
    params.set('template', activeTheme.id);
    if (senderName.trim()) params.set('from', senderName.trim());
    if (recipientName.trim()) params.set('to', recipientName.trim());
    params.set('lang', lang);
    return `${SITE_CONFIG.domain.replace(/\/$/, '')}/?${params.toString()}`;
  };

  const shareUrl = buildShareUrl();
  const senderText = senderName.trim() ? `\n— ${senderName.trim()}` : '';
  const shareBodyText = `${effectiveMessage}${senderText}\n\n${shareUrl}`;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleNativeShareImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.toBlob(async (blob) => {
      if (!blob) {
        handleDownloadPng();
        return;
      }

      const file = new File([blob], `happy-new-year-2027-${activeTheme.id}.png`, {
        type: 'image/png',
      });

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        try {
          await navigator.share({
            title: 'Happy New Year 2027',
            text: `${effectiveMessage}${senderText}`,
            url: shareUrl,
            files: [file],
          });
          return;
        } catch {
          // User canceled or native share unsupported; fallback to download
        }
      }

      handleDownloadPng();
    }, 'image/png');
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareBodyText)}`;
  const pinterestHref = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
    shareUrl
  )}&description=${encodeURIComponent(
    `${effectiveMessage} — Happy New Year 2027`
  )}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    shareUrl
  )}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `${effectiveMessage}${senderText}`
  )}&url=${encodeURIComponent(shareUrl)}`;

  return (
    <div id="card-maker" className="space-y-8">
      {/* 10 Editable Designer Templates Visual Selector */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-zinc-200">
            {t.cardMaker.templateGalleryTitle}
          </h3>
          <span className="font-mono-tabular text-xs text-zinc-400">
            10 / 10 Templates
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {CARD_THEMES.map((theme) => (
            <TemplateMiniThumb
              key={theme.id}
              theme={theme}
              lang={lang}
              isSelected={selectedThemeId === theme.id}
              onSelect={() => onSelectThemeId(theme.id)}
            />
          ))}
        </div>
      </div>

      {/* Editor & Live Preview Split */}
      <div className="grid grid-cols-1 gap-8 border-t border-zinc-800 pt-8 lg:grid-cols-12 lg:items-start">
        {/* Controls Column */}
        <div className="space-y-5 lg:col-span-5">
          <div>
            <label htmlFor="card-headline" className="block text-xs font-medium text-zinc-300">
              {t.cardMaker.headlineLabel}
            </label>
            <input
              id="card-headline"
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder={
                lang === 'hi' ? activeTheme.defaultHeadlineHi : activeTheme.defaultHeadlineEn
              }
              className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <label htmlFor="card-sender" className="block text-xs font-medium text-zinc-300">
                {t.cardMaker.yourNameLabel}
              </label>
              <input
                id="card-sender"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder={t.cardMaker.yourNamePlaceholder}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="card-recipient" className="block text-xs font-medium text-zinc-300">
                {t.cardMaker.recipientLabel}
              </label>
              <input
                id="card-recipient"
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder={t.cardMaker.recipientPlaceholder}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="card-message" className="block text-xs font-medium text-zinc-300">
              {t.cardMaker.messageLabel}
            </label>
            <textarea
              id="card-message"
              rows={3}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder={lang === 'hi' ? activeTheme.defaultWishHi : activeTheme.defaultWishEn}
              className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* Photo Upload + Frame Shape */}
          <div className="space-y-3 rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
            <span className="block text-xs font-medium text-zinc-300">
              {t.cardMaker.photoLabel}
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-amber-500/60 whitespace-nowrap shrink-0">
                <Upload className="h-3.5 w-3.5 text-amber-400" />
                <span>{photoName ? photoName.slice(0, 22) : t.cardMaker.photoLabel}</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                />
              </label>

              {photoImage && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-2 text-xs font-medium text-rose-300 hover:border-rose-700/60 whitespace-nowrap shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{t.cardMaker.removePhoto}</span>
                </button>
              )}
            </div>
            <p className="text-[11px] text-zinc-500">{t.cardMaker.photoHint}</p>

            {photoImage && (
              <div className="pt-2 border-t border-zinc-800/80">
                <span className="block text-[11px] font-medium text-zinc-400">
                  {t.cardMaker.photoShapeLabel}
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'circle', label: t.cardMaker.photoShapes.circle },
                      { id: 'arch', label: t.cardMaker.photoShapes.arch },
                      { id: 'rounded', label: t.cardMaker.photoShapes.rounded },
                    ] as const
                  ).map((shape) => (
                    <button
                      key={shape.id}
                      type="button"
                      onClick={() => setPhotoShape(shape.id)}
                      className={`rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                        photoShape === shape.id
                          ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                          : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {shape.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Card Aspect Ratio Selector */}
          <div>
            <span className="block text-xs font-medium text-zinc-300">
              {t.cardMaker.formatLabel}
            </span>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {(
                [
                  { id: 'square', label: t.cardMaker.formats.square },
                  { id: 'pinterest', label: t.cardMaker.formats.pinterest },
                  { id: 'story', label: t.cardMaker.formats.story },
                ] as const
              ).map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => onSelectFormat(fmt.id)}
                  className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedFormat === fmt.id
                      ? 'border-amber-500 bg-amber-500/10 text-amber-300'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700'
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Canvas Preview & Complete Sharing Suite */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-5 sm:p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-4 border-b border-zinc-800/80 pb-3">
            <span className="text-xs font-medium text-zinc-400">
              {t.cardMaker.previewHeading} · {lang === 'hi' ? activeTheme.nameHi : activeTheme.nameEn}
            </span>
            <span className="font-mono-tabular text-xs text-zinc-500">
              {selectedFormat === 'square'
                ? '1080 × 1080 px'
                : selectedFormat === 'pinterest'
                  ? '1000 × 1500 px'
                  : '1080 × 1920 px'}
            </span>
          </div>

          <div className="flex items-center justify-center rounded-lg bg-[#09090B] p-3 sm:p-5">
            <canvas
              ref={canvasRef}
              className="max-h-[560px] w-auto max-w-full rounded-md border border-zinc-800 shadow-lg"
            />
          </div>

          {/* Primary Actions: Download + Native Share + Copy Link */}
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-zinc-800/80 pt-4">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" />
              <span>{t.cardMaker.downloadBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleNativeShareImage}
              className="inline-flex items-center gap-2 rounded-lg border border-amber-500/50 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-500/20 whitespace-nowrap shrink-0"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{t.cardMaker.nativeShareBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 whitespace-nowrap shrink-0"
            >
              {linkCopied ? (
                <Check className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Link2 className="h-3.5 w-3.5 text-zinc-400" />
              )}
              <span>
                {linkCopied ? t.cardMaker.copiedLinkBtn : t.cardMaker.copyLinkBtn}
              </span>
            </button>
          </div>

          {/* Social Platform Direct Share Row */}
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700/60 bg-emerald-950/50 px-3.5 py-2 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-900/60 whitespace-nowrap shrink-0"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>{t.cardMaker.whatsappShareBtn}</span>
            </a>

            <a
              href={pinterestHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-700/60 bg-rose-950/40 px-3.5 py-2 text-xs font-medium text-rose-200 transition-colors hover:bg-rose-900/50 whitespace-nowrap shrink-0"
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>{t.cardMaker.pinterestShareBtn}</span>
            </a>

            <a
              href={facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-700/60 bg-sky-950/40 px-3.5 py-2 text-xs font-medium text-sky-200 transition-colors hover:bg-sky-900/50 whitespace-nowrap shrink-0"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>{t.cardMaker.facebookShareBtn}</span>
            </a>

            <a
              href={xHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 whitespace-nowrap shrink-0"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>{t.cardMaker.xShareBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
