import React, { useState } from 'react';
import {
  Bell,
  CalendarDays,
  ChevronLeft,
  Headphones,
  Home,
  Image as ImageIcon,
  Menu,
  PlaySquare,
  Trophy,
  User,
  Users,
} from 'lucide-react';
import type { ScreenId } from '../data/coutureData';

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#163a72] via-[#0c2347] to-[#061630] text-[#f5cf6e] ${className}`}
      >
        <div className="text-center px-2">
          <CrownMark className="w-7 h-7 mx-auto mb-1 opacity-80" />
          <span className="text-[11px] font-medium tracking-wide">{fallbackLabel ?? alt}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function CrownMark({ className = 'w-12 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 62" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cdCrownGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff6cc" />
          <stop offset="45%" stopColor="#f4c85b" />
          <stop offset="100%" stopColor="#b87d1a" />
        </linearGradient>
      </defs>
      <path
        d="M16 49L8 24C18 28 28 26 36 16C44 26 52 24 60 6C68 24 76 26 84 16C92 26 102 28 112 24L104 49C88 53 32 53 16 49Z"
        stroke="url(#cdCrownGrad)"
        strokeWidth="3.5"
        fill="url(#cdCrownGrad)"
        fillOpacity="0.22"
        strokeLinejoin="round"
      />
      <path d="M18 48C40 43 80 43 102 48L100 56C78 51 42 51 20 56Z" fill="url(#cdCrownGrad)" />
      <circle cx="60" cy="6" r="4.5" fill="#fff6cc" />
      <circle cx="36" cy="16" r="3.5" fill="#ffe99c" />
      <circle cx="84" cy="16" r="3.5" fill="#ffe99c" />
      <circle cx="8" cy="24" r="3" fill="#f4c85b" />
      <circle cx="112" cy="24" r="3" fill="#f4c85b" />
      <polygon points="60,26 67,35 60,42 53,35" fill="#fff9e3" stroke="#d49425" strokeWidth="1.5" />
      <circle cx="38" cy="37" r="3" fill="#fff6cc" />
      <circle cx="82" cy="37" r="3" fill="#fff6cc" />
      <circle cx="28" cy="51" r="2.2" fill="#1a1103" />
      <circle cx="44" cy="49.5" r="2.2" fill="#1a1103" />
      <circle cx="60" cy="49" r="2.5" fill="#fff9e3" />
      <circle cx="76" cy="49.5" r="2.2" fill="#1a1103" />
      <circle cx="92" cy="51" r="2.2" fill="#1a1103" />
    </svg>
  );
}

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-col items-center select-none">
      <CrownMark className={compact ? 'w-11 h-6 -mb-1' : 'w-14 h-7 -mb-1'} />
      <span
        className={`gold-text font-bold tracking-[0.06em] leading-none text-center ${
          compact ? 'text-[17px]' : 'text-[23px]'
        }`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        COUTURE
        {!compact && (
          <>
            <br />
            <span className="text-[24px] tracking-[0.12em]">D&apos;OR</span>
          </>
        )}
        {compact && <span className="ml-1.5">D&apos;OR</span>}
      </span>
      <div className="flex items-center gap-1.5 mt-1 w-full max-w-[165px]">
        <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#f3c861]" />
        <div className="w-2 h-2 rotate-45 bg-[#fff2c2] border border-[#c88d24] shrink-0" />
        <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#f3c861]" />
      </div>
      {!compact && (
        <p className="text-[8.5px] font-semibold tracking-[0.26em] text-[#f9e7b8] mt-1 whitespace-nowrap">
          FASHION · TALENT · EXCELLENCE
        </p>
      )}
    </div>
  );
}

export function ScreenHeader({
  mode = 'menu',
  compactBrand = true,
  unreadCount,
  onMenu,
  onBack,
  onOpenNotifications,
  onBrandClick,
}: {
  mode?: 'menu' | 'back';
  compactBrand?: boolean;
  unreadCount: number;
  onMenu: () => void;
  onBack: () => void;
  onOpenNotifications: () => void;
  onBrandClick?: () => void;
}) {
  return (
    <>
      <header className="fixed lg:sticky top-0 left-0 right-0 z-40 flex items-center justify-between px-3.5 safe-pt pb-2.5 bg-[#061630] border-b border-[#f3c861]/35 shadow-[0_8px_24px_rgba(2,10,26,0.62)] min-h-[72px]">
        <button
          type="button"
          onClick={mode === 'back' ? onBack : onMenu}
          aria-label={mode === 'back' ? 'Go back' : 'Open menu'}
          className="w-11 h-11 rounded-full gold-outline-btn flex items-center justify-center shrink-0 cursor-pointer active:scale-95"
        >
          {mode === 'back' ? (
            <ChevronLeft className="w-6 h-6 text-[#fce597]" strokeWidth={2.4} />
          ) : (
            <Menu className="w-5 h-5 text-[#fce597]" strokeWidth={2.4} />
          )}
        </button>

        <div className="flex-1 flex justify-center px-2 min-w-0">
          {onBrandClick ? (
            <button
              type="button"
              onClick={onBrandClick}
              aria-label="Open COUTURE D'OR Royal Crest"
              className="cursor-pointer active:scale-95 transition-transform"
            >
              <BrandLockup compact={compactBrand} />
            </button>
          ) : (
            <BrandLockup compact={compactBrand} />
          )}
        </div>

        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Open notifications"
          className="relative w-11 h-11 rounded-full gold-outline-btn flex items-center justify-center shrink-0 cursor-pointer active:scale-95"
        >
          <Bell className="w-5 h-5 text-[#fce597]" strokeWidth={2.2} />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[19px] h-[19px] px-1 rounded-full bg-gradient-to-b from-red-500 to-red-700 text-white text-[10px] font-bold flex items-center justify-center border border-[#061630] shadow-[0_0_10px_rgba(239,68,68,0.6)] tabular-nums">
              {unreadCount}
            </span>
          )}
        </button>
      </header>
      {/* Spacer so content NEVER slides underneath or gets sliced by fixed mobile header */}
      <div className="header-spacer shrink-0" aria-hidden="true" />
    </>
  );
}

export function TaglineBar({ text = 'DREAM · DESIGN · SHINE' }: { text?: string }) {
  return (
    <div className="flex items-center gap-3 px-5 py-3">
      <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#f3c861]/70 to-[#f3c861]" />
      <span
        className="text-[11px] font-semibold tracking-[0.26em] text-[#fce597] whitespace-nowrap"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {text}
      </span>
      <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[#f3c861]/70 to-[#f3c861]" />
    </div>
  );
}

export function LaurelSide({ flip = false, className = 'w-6 h-12' }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 36 80"
      fill="none"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path d="M29 74C16 61 12 42 18 14" stroke="#f3c861" strokeWidth="2.2" strokeLinecap="round" />
      {[
        { cx: 14, cy: 62, rot: -45 },
        { cx: 23, cy: 59, rot: 35 },
        { cx: 11, cy: 49, rot: -50 },
        { cx: 20, cy: 46, rot: 30 },
        { cx: 10, cy: 36, rot: -42 },
        { cx: 19, cy: 33, rot: 38 },
        { cx: 12, cy: 23, rot: -32 },
        { cx: 21, cy: 21, rot: 42 },
        { cx: 18, cy: 11, rot: 5 },
      ].map((leaf, idx) => (
        <ellipse
          key={idx}
          cx={leaf.cx}
          cy={leaf.cy}
          rx="4.2"
          ry="7.5"
          transform={`rotate(${leaf.rot} ${leaf.cx} ${leaf.cy})`}
          fill="url(#leafGold)"
        />
      ))}
      <defs>
        <linearGradient id="leafGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4c4" />
          <stop offset="100%" stopColor="#c98e23" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BottomNav({
  active,
  onNavigate,
  variant = 'default',
}: {
  active: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  variant?: 'default' | 'media';
}) {
  const defaultItems: { id: ScreenId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'participants', label: 'Participants', icon: Users },
    { id: 'awards', label: 'Awards', icon: Trophy },
    { id: 'events', label: 'Events', icon: CalendarDays },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const mediaItems: { id: ScreenId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'participants', label: 'Participants', icon: Users },
    { id: 'awards', label: 'Awards', icon: Trophy },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'videos', label: 'Videos', icon: PlaySquare },
    { id: 'support', label: 'Support', icon: Headphones },
  ];

  const items = variant === 'media' ? mediaItems : defaultItems;

  return (
    <>
      {/* Spacer so last content never hides behind fixed mobile bottom bar */}
      <div className="h-[88px] lg:h-0 shrink-0" aria-hidden="true" />
      <nav className="fixed lg:sticky bottom-0 left-0 right-0 z-40 mt-auto px-2.5 safe-pb pt-2 bg-gradient-to-t from-[#061630] via-[#061630]/92 to-transparent">
        <div className="ivory-dock rounded-[26px] px-1.5 py-1.5 flex items-center justify-between max-w-[920px] mx-auto">
          {items.map((item, idx) => {
            const Icon = item.icon;
            const isActive =
              active === item.id ||
              (item.id === 'awards' && active === 'results') ||
              (item.id === 'participants' && active === 'voting');
            return (
              <React.Fragment key={item.id}>
                {idx > 0 && (
                  <span className="h-6 w-[1px] bg-gradient-to-b from-transparent via-[#0a2145]/20 to-transparent shrink-0" />
                )}
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative flex-1 min-w-0 min-h-[50px] flex flex-col items-center justify-center py-1 px-0.5 rounded-[20px] transition-all cursor-pointer active:scale-95 ${
                    isActive
                      ? 'bg-gradient-to-b from-[#ffe99e] via-[#f4c658] to-[#cf9020] text-[#071936] shadow-[0_4px_16px_rgba(209,144,32,0.48)] border border-[#ffeeb0]'
                      : 'text-[#081c3a] hover:bg-[#081c3a]/8'
                  }`}
                >
                  <Icon className="w-[19px] h-[19px] shrink-0" />
                  <span
                    className={`font-bold mt-0.5 leading-tight truncate max-w-full ${
                      variant === 'media' ? 'text-[9.5px] sm:text-[10.5px]' : 'text-[10px] sm:text-[11px]'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </nav>
    </>
  );
}

export function QrCodeSvg({ value, className = 'w-20 h-20' }: { value: string; className?: string }) {
  const size = 21;
  const cells: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        cells[r0 + r][c0 + c] = border || inner;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTL = r < 8 && c < 8;
      const inTR = r < 8 && c >= size - 8;
      const inBL = r >= size - 8 && c < 8;
      if (inTL || inTR || inBL) continue;
      if (r === 6 || c === 6) {
        cells[r][c] = (r + c) % 2 === 0;
        continue;
      }
      const v = (hash ^ ((r + 3) * 73856093) ^ ((c + 7) * 19349663)) >>> 0;
      cells[r][c] = v % 3 === 0 || (r + c + hash) % 5 === 0;
    }
  }

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={`bg-white p-1.5 rounded ${className}`} role="img" aria-label={`QR Code ${value}`}>
      {cells.map((row, r) =>
        row.map((on, c) => (on ? <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#0c0802" /> : null)),
      )}
    </svg>
  );
}
