'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Volume2, VolumeX, ArrowRight, Globe, Clock } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { FireworksCanvas } from '@/components/FireworksCanvas';
import { celebrationAudio } from '@/lib/audio';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
  localTimeStr: string;
}

function getCountdownState(targetTimestamp: number): CountdownState {
  const now = new Date();
  const diff = targetTimestamp - now.getTime();
  const localTimeStr = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true, localTimeStr };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, arrived: false, localTimeStr };
}

export function HeroCountdown({ onOpenCardMaker }: { onOpenCardMaker: () => void }) {
  const { lang, setLang, t } = useLanguage();
  const [burstTrigger, setBurstTrigger] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [previewMidnight, setPreviewMidnight] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    arrived: false,
    localTimeStr: '--:--:--',
  });

  useEffect(() => {
    const target = new Date('2027-01-01T00:00:00').getTime();
    const update = () => setCountdown(getCountdownState(target));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => {
      celebrationAudio.stop();
    };
  }, []);

  const toggleMusic = () => {
    if (musicPlaying) {
      celebrationAudio.stop();
      setMusicPlaying(false);
    } else {
      const started = celebrationAudio.start();
      setMusicPlaying(started);
    }
  };

  const triggerFireworks = () => {
    setBurstTrigger((n) => n + 1);
  };

  const isMidnightActive = countdown.arrived || previewMidnight;

  const pad = (val: number) => String(val).padStart(2, '0');

  return (
    <section
      id="countdown"
      className="relative overflow-hidden border-b border-zinc-800/80 bg-[#09090B]"
    >
      <FireworksCanvas burstTrigger={burstTrigger} celebrationMode={isMidnightActive} />

      {/* Radial subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(245,158,11,0.12),transparent_60%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14">
        {/* Workspace Control Bar (Language Toggle + Fireworks + Music) */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/70 pb-5">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <Globe className="h-4 w-4 text-amber-400 shrink-0" />
            <span>{t.hero.kicker}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Bilingual Switcher */}
            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-900/90 p-1"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-amber-500 text-zinc-950'
                    : 'text-zinc-300 hover:text-zinc-50'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'hi'
                    ? 'bg-amber-500 text-zinc-950'
                    : 'text-zinc-300 hover:text-zinc-50'
                }`}
              >
                हिन्दी
              </button>
            </div>

            <button
              type="button"
              onClick={triggerFireworks}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-amber-500/50 hover:text-amber-300 whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>{t.hero.fireworksBtn}</span>
            </button>

            <button
              type="button"
              onClick={toggleMusic}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                musicPlaying
                  ? 'border-amber-500/60 bg-amber-500/15 text-amber-300'
                  : 'border-zinc-800 bg-zinc-900/90 text-zinc-200 hover:border-zinc-700'
              }`}
            >
              {musicPlaying ? (
                <Volume2 className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-zinc-400" />
              )}
              <span>{musicPlaying ? t.hero.musicPause : t.hero.musicPlay}</span>
            </button>
          </div>
        </div>

        {/* Hero Copy & Dominant Visual Countdown Anchor */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl font-bold leading-tight tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.35rem]"
            >
              {isMidnightActive ? t.countdown.arrivedTitle : t.hero.title}
            </motion.h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {isMidnightActive ? t.countdown.arrivedSubtitle : t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenCardMaker}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#studio"
                className="inline-flex items-center rounded-lg border border-zinc-700 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-zinc-50 whitespace-nowrap shrink-0"
              >
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>

          {/* Live 2027 Countdown Panel */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-zinc-800 bg-[#121217]/95 p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <Clock className="h-4 w-4 text-amber-400" />
                  <span>
                    {t.countdown.localClockLabel}:{' '}
                    <span className="font-mono-tabular text-zinc-200">
                      {countdown.localTimeStr}
                    </span>
                  </span>
                </div>

                {!countdown.arrived && (
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewMidnight((p) => !p);
                      setBurstTrigger((n) => n + 1);
                    }}
                    className="text-xs font-medium text-amber-400 hover:text-amber-300 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    {previewMidnight ? t.hero.exitPreview : t.hero.previewMidnight}
                  </button>
                )}
              </div>

              {isMidnightActive ? (
                <div className="py-8 text-center">
                  <div className="font-display text-6xl font-bold tracking-tight text-amber-400 sm:text-7xl">
                    2027
                  </div>
                  <p className="mt-3 text-sm text-zinc-300">
                    {t.countdown.arrivedTitle}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                  {[
                    { value: pad(countdown.days), label: t.countdown.days },
                    { value: pad(countdown.hours), label: t.countdown.hours },
                    { value: pad(countdown.minutes), label: t.countdown.minutes },
                    { value: pad(countdown.seconds), label: t.countdown.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-lg border border-zinc-800/90 bg-zinc-950/80 px-3 py-4 text-center"
                    >
                      <div className="font-mono-tabular text-3xl font-semibold tracking-tight text-amber-400 sm:text-4xl">
                        {unit.value}
                      </div>
                      <div className="mt-1.5 text-xs font-medium text-zinc-400">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
