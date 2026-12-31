'use client';

import { useEffect, useState } from 'react';
import { Globe2 } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { WORLD_CITIES } from '@/lib/i18n';

interface CityClockState {
  localTime: string;
  localDate: string;
  remaining: string;
  arrived: boolean;
}

function getCityParts(now: Date, timeZone: string) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const map: Record<string, number> = {};
  for (const p of parts) {
    if (p.type !== 'literal') {
      map[p.type] = parseInt(p.value, 10);
    }
  }
  const hour = map.hour === 24 ? 0 : map.hour;
  const wallAsUtc = Date.UTC(map.year, map.month - 1, map.day, hour, map.minute, map.second);
  return {
    year: map.year,
    wallAsUtc,
  };
}

function computeCityClock(now: Date, timeZone: string): CityClockState {
  const localTime = now.toLocaleTimeString([], {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const localDate = now.toLocaleDateString([], {
    timeZone,
    month: 'short',
    day: 'numeric',
  });

  const { year, wallAsUtc } = getCityParts(now, timeZone);
  if (year >= 2027) {
    return {
      localTime,
      localDate,
      remaining: '00d 00h 00m',
      arrived: true,
    };
  }

  const target2027AsUtc = Date.UTC(2027, 0, 1, 0, 0, 0);
  const diffMs = Math.max(0, target2027AsUtc - wallAsUtc);

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diffMs / (1000 * 60)) % 60);

  return {
    localTime,
    localDate,
    remaining: `${days}d ${String(hours).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m`,
    arrived: false,
  };
}

export function WorldCelebrations() {
  const { lang, t } = useLanguage();
  const [clocks, setClocks] = useState<Record<string, CityClockState>>({});

  useEffect(() => {
    const updateAll = () => {
      const now = new Date();
      const next: Record<string, CityClockState> = {};
      for (const city of WORLD_CITIES) {
        next[city.id] = computeCityClock(now, city.timeZone);
      }
      setClocks(next);
    };
    updateAll();
    const id = window.setInterval(updateAll, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="world" className="border-t border-zinc-800/80 bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="mb-8 flex flex-col gap-3 border-b border-zinc-800 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              {t.world.heading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
              {t.world.subheading}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Globe2 className="h-4 w-4 text-amber-400" />
            <span>8 Global Timezones</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORLD_CITIES.map((city) => {
            const state = clocks[city.id];
            return (
              <article
                key={city.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-[#121217] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                    <span>{lang === 'hi' ? city.countryHi : city.countryEn}</span>
                    <span className="font-mono-tabular">{state?.localDate || '--'}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-xl font-semibold text-zinc-100">
                    {lang === 'hi' ? city.cityHi : city.cityEn}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                    {lang === 'hi' ? city.traditionHi : city.traditionEn}
                  </p>
                </div>

                <div className="mt-5 space-y-1.5 border-t border-zinc-800/80 pt-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">{t.world.localTime}</span>
                    <span className="font-mono-tabular font-medium text-zinc-200">
                      {state?.localTime || '--:--:--'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">{t.world.countdownLabel}</span>
                    <span
                      className={`font-mono-tabular font-semibold ${
                        state?.arrived ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {state?.arrived ? t.world.celebrated : state?.remaining || '--'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
