import React, { useMemo } from 'react';
import { Crown, Sparkles } from 'lucide-react';

interface DustMote {
  left: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
}

/**
 * Lightweight ambient 24K gold dust motes floating gracefully up the obsidian stage.
 * Uses pure CSS transforms so it stays silky smooth at 60fps on Android WebViews.
 */
export function GoldStardust({ count = 16 }: { count?: number }) {
  const motes = useMemo<DustMote[]>(() => {
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx * 73 + 17) % 100;
      const sizePx = idx % 3 === 0 ? 4 : idx % 2 === 0 ? 3 : 2;
      return {
        left: `${(seed * 0.96 + 2).toFixed(1)}%`,
        size: `${sizePx}px`,
        duration: `${10 + (idx % 7) * 2.4}s`,
        delay: `-${(idx * 1.7) % 14}s`,
        opacity: 0.35 + (idx % 4) * 0.14,
      };
    });
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1] overflow-hidden"
    >
      {motes.map((m, i) => (
        <span
          key={i}
          className="gold-dust-mote"
          style={{
            left: m.left,
            width: m.size,
            height: m.size,
            animationDuration: m.duration,
            animationDelay: m.delay,
            opacity: m.opacity,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Radial 24K gold sparkle celebration triggered on voting or registration completion.
 */
export function GoldConfettiBurst({ burstKey }: { burstKey: number }) {
  const sparks = useMemo(() => {
    if (!burstKey) return [];
    return Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2 + ((burstKey * 0.3) % 0.6);
      const dist = 68 + (i % 3) * 42;
      return {
        id: `${burstKey}-${i}`,
        tx: `${Math.round(Math.cos(angle) * dist)}px`,
        ty: `${Math.round(Math.sin(angle) * dist - 20)}px`,
        rot: `${(i * 47) % 360}deg`,
        size: i % 3 === 0 ? 10 : i % 2 === 0 ? 7 : 5,
        isDiamond: i % 2 === 0,
      };
    });
  }, [burstKey]);

  if (!burstKey) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[70]">
      {sparks.map((s) => (
        <span
          key={s.id}
          className="gold-spark-particle"
          style={
            {
              width: `${s.size}px`,
              height: `${s.size}px`,
              background:
                s.size >= 10
                  ? 'linear-gradient(135deg, #fff9dc, #f3c861)'
                  : 'linear-gradient(135deg, #ffe799, #c88d24)',
              borderRadius: s.isDiamond ? '2px' : '9999px',
              boxShadow: '0 0 12px rgba(255, 226, 130, 0.9)',
              '--tx': s.tx,
              '--ty': s.ty,
              '--rot': s.rot,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

const TICKER_ITEMS = [
  "COUTURE D'OR 2026",
  '25–26 APRIL • NEW DELHI',
  'LIVE PUBLIC VOTING OPEN',
  '₹5 LAKH+ GRAND PRIZE POOL',
  'INTERNATIONAL RUNWAY SHOW',
  'VERIFIED QR CERTIFICATES',
];

/**
 * Slim shimmering luxury runway ribbon ticker.
 */
export function RoyalMarquee() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-[#f3c861]/45 bg-gradient-to-r from-[#071a38] via-[#103060] to-[#071a38] py-2 select-none shadow-[0_4px_16px_rgba(2,10,26,0.45)]">
      <div className="marquee-track flex items-center gap-6">
        {repeated.map((label, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 text-[10.5px] font-bold tracking-[0.2em] text-[#fce597] whitespace-nowrap"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {idx % 2 === 0 ? (
              <Crown className="w-3.5 h-3.5 text-[#f5cf6e] shrink-0" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-[#ffe99e] shrink-0" />
            )}
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
