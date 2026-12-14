'use client';

import type { CSSProperties } from 'react';
import { holidayTheme } from '@/config/holidayTheme';

interface Snowflake {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  isGold: boolean;
}

// Deterministic particle layout to avoid SSR/client hydration mismatches.
const SNOWFLAKES: Snowflake[] = Array.from({ length: 28 }, (_, index) => {
  const seed = (index * 37 + 13) % 100;
  return {
    id: index,
    left: `${(index * 3.6 + (seed % 5)) % 98}%`,
    size: 2 + (seed % 4),
    duration: `${10 + (seed % 10)}s`,
    delay: `${-((seed % 14) * 0.9)}s`,
    drift: `${(seed % 2 === 0 ? 1 : -1) * (12 + (seed % 28))}px`,
    opacity: 0.2 + ((seed % 5) * 0.08),
    isGold: index % 5 === 0,
  };
});

function SparkleIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}

export function HolidaySnowfall() {
  if (!holidayTheme.enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {/* Subtle festive ambient top glow */}
      <div className="absolute -top-32 left-1/2 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-red-500/12 via-amber-400/12 to-emerald-500/12 blur-3xl" />

      {SNOWFLAKES.map((flake) => {
        const style = {
          left: flake.left,
          width: `${flake.size}px`,
          height: `${flake.size}px`,
          '--snow-duration': flake.duration,
          '--snow-delay': flake.delay,
          '--snow-drift': flake.drift,
          '--snow-opacity': flake.opacity,
        } as CSSProperties;

        return (
          <span
            key={flake.id}
            style={style}
            className={`animate-snowfall absolute -top-4 rounded-full ${
              flake.isGold
                ? 'bg-amber-200/80 shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                : 'bg-white/75 shadow-[0_0_6px_rgba(255,255,255,0.4)]'
            }`}
          />
        );
      })}
    </div>
  );
}

export function HolidayPromoStrip() {
  if (!holidayTheme.enabled) {
    return null;
  }

  return (
    <div className="relative overflow-hidden border-b border-amber-300/15 bg-gradient-to-r from-[#1c0c0c]/95 via-[#181410]/95 to-[#0b1a14]/95 backdrop-blur-md">
      {/* Subtle moving light sheen */}
      <div
        aria-hidden="true"
        className="animate-holiday-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-amber-200/10 to-transparent"
      />
      <div className="relative max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-amber-100">
          <SparkleIcon className="w-3 h-3 text-amber-300" />
          <span>{holidayTheme.bannerTitle}</span>
        </span>
        <span className="hidden sm:inline text-white/20">|</span>
        <span className="text-white/80">
          <strong className="text-amber-300 font-semibold">Extra {holidayTheme.discountPercent}% OFF</strong>
          <span className="text-white/55"> · up to 67% total</span>
        </span>
        {holidayTheme.promoCode && (
          <span className="rounded-md border border-amber-300/25 bg-amber-300/10 px-2 py-0.5 font-mono text-[11px] text-amber-200">
            {holidayTheme.promoCode}
          </span>
        )}
        <a
          href="#pricing"
          className="inline-flex items-center gap-1 font-medium text-amber-200 underline decoration-amber-300/40 underline-offset-4 hover:text-white hover:decoration-white/60 transition-colors"
        >
          {holidayTheme.bannerCta}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}

export function NewYearTransitionCard() {
  if (!holidayTheme.enabled) {
    return null;
  }

  return (
    <a
      href="#pricing"
      className="group relative mb-5 inline-flex items-center p-[1px] rounded-full transition-transform duration-300 hover:scale-[1.03]"
    >
      {/* Gradient glowing border */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-gradient-to-r from-red-500/50 via-amber-300/70 to-emerald-400/50 opacity-75 group-hover:opacity-100 transition-opacity"
      />
      {/* Breathing outer halo */}
      <span
        aria-hidden="true"
        className="animate-holiday-glow-pulse absolute -inset-1 rounded-full bg-gradient-to-r from-red-500/20 via-amber-400/25 to-emerald-500/20 blur-xl -z-10"
      />

      {/* Inner frosted dark-glass pill */}
      <span className="relative flex items-center gap-3.5 rounded-full bg-[#0f0d0c]/95 px-5 py-2.5 backdrop-blur-xl">
        {/* Year transition display */}
        <span className="flex items-center gap-2">
          <span className="text-sm font-medium text-white/40 line-through decoration-white/30 tabular-nums">
            {holidayTheme.yearTransition.from}
          </span>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="w-3.5 h-3.5 text-amber-300/80 transition-transform duration-300 group-hover:translate-x-0.5"
          >
            <path
              d="M3 8h10m0 0L9.5 4.5M13 8l-3.5 3.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="relative inline-flex items-center">
            <span className="holiday-gradient-text text-lg font-extrabold tracking-tight tabular-nums leading-none">
              {holidayTheme.yearTransition.to}
            </span>
            <SparkleIcon className="animate-holiday-twinkle ml-1 w-3 h-3 text-amber-300" />
            <SparkleIcon
              className="animate-holiday-twinkle absolute -top-2 right-0 w-2 h-2 text-amber-200"
            />
          </span>
        </span>

        <span className="h-4 w-px bg-white/15" aria-hidden="true" />

        {/* Single crisp discount label */}
        <span className="flex items-center gap-2 text-xs sm:text-sm">
          <span className="font-medium text-white/90">
            Extra{' '}
            <span className="font-semibold text-amber-300">
              {holidayTheme.discountPercent}% OFF
            </span>
          </span>
          <span className="hidden sm:inline text-white/45">·</span>
          <span className="hidden sm:inline text-xs text-white/60">
            Holiday Deal
          </span>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="w-3.5 h-3.5 text-amber-300/80 transition-transform duration-300 group-hover:translate-x-0.5"
          >
            <path
              d="M6 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </a>
  );
}
