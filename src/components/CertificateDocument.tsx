import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Star } from 'lucide-react';
import { CrownMark, LaurelSide, QrCodeSvg, SafeImage } from './CoutureChrome';

export interface CertificateDocumentProps {
  name: string;
  category: string;
  location: string;
  certId: string;
  photoUrl: string;
  id?: string;
}

const BASE_W = 800;
const BASE_H = 520;

/**
 * Pixel-faithful responsive COUTURE D'OR horizontal gold-and-navy
 * Certificate of Participation with strictly separated columns so
 * the golden statue silhouette NEVER overlaps text or creates a double box.
 */
export function CertificateDocument({
  name,
  category,
  location,
  certId,
  photoUrl,
  id,
}: CertificateDocumentProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(Math.min(1.15, w / BASE_W));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full overflow-hidden rounded-[16px] shadow-[0_0_34px_rgba(243,200,97,0.34)]"
      style={{ height: `${Math.round(BASE_H * scale)}px` }}
    >
      <div
        id={id}
        style={{
          width: `${BASE_W}px`,
          height: `${BASE_H}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="relative overflow-hidden bg-[#061630] border-[4px] border-[#e6b34b] select-none"
      >
        {/* Warm ivory-gold parchment core fading smoothly into deep royal navy corners */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 80% at 54% 55%, #fffef9 0%, #faf0d8 52%, #e9cd8e 78%, #0d2448 97%, #061630 100%)',
          }}
        />

        {/* Decorative sweeping royal navy & gold ribbons */}
        <svg
          viewBox="0 0 800 520"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <defs>
            <linearGradient id="cdRibbonGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff3bd" />
              <stop offset="42%" stopColor="#f0bd50" />
              <stop offset="100%" stopColor="#9c6b14" />
            </linearGradient>
            <linearGradient id="cdRibbonNavy" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#123162" />
              <stop offset="100%" stopColor="#061630" />
            </linearGradient>
          </defs>
          {/* Top royal navy sweeping band */}
          <path d="M0,0 L800,0 L800,118 Q640,42 400,66 Q160,90 0,185 Z" fill="url(#cdRibbonNavy)" />
          <path
            d="M0,185 Q160,90 400,66 Q640,42 800,118 L800,104 Q640,28 400,52 Q160,76 0,168 Z"
            fill="url(#cdRibbonGold)"
          />
          {/* Top-left gold swoosh */}
          <path d="M0,0 L215,0 Q115,65 0,128 Z" fill="#091f42" />
          <path d="M0,120 Q115,60 225,0" fill="none" stroke="url(#cdRibbonGold)" strokeWidth="5" />
          {/* Bottom-left sweeping navy ribbon */}
          <path d="M0,368 Q170,455 390,520 L0,520 Z" fill="url(#cdRibbonNavy)" />
          <path
            d="M0,358 Q175,445 415,520 L385,520 Q168,452 0,372 Z"
            fill="url(#cdRibbonGold)"
          />
          {/* Bottom-right golden silk arc */}
          <path d="M510,520 Q670,465 800,390 L800,520 Z" fill="url(#cdRibbonGold)" fillOpacity="0.24" />
          <path
            d="M525,520 Q675,468 800,400"
            fill="none"
            stroke="url(#cdRibbonGold)"
            strokeWidth="4"
          />
          {/* Gold sparkle dots in top navy sky */}
          <circle cx="95" cy="70" r="2.2" fill="#fff2c2" opacity="0.85" />
          <circle cx="245" cy="36" r="1.8" fill="#f5cf6e" opacity="0.7" />
          <circle cx="570" cy="40" r="2.2" fill="#fff2c2" opacity="0.85" />
          <circle cx="670" cy="24" r="1.6" fill="#f5cf6e" opacity="0.7" />
          <circle cx="725" cy="72" r="2.4" fill="#fff2c2" opacity="0.9" />
          <circle cx="640" cy="84" r="1.5" fill="#f5cf6e" opacity="0.7" />
          {/* Inner crisp gold double frame */}
          <rect
            x="10"
            y="10"
            width="780"
            height="500"
            rx="12"
            fill="none"
            stroke="url(#cdRibbonGold)"
            strokeWidth="2.2"
          />
        </svg>

        {/* Top-left Script Tagline */}
        <p
          className="absolute top-[22px] left-[28px] z-10 text-[24px] text-[#ffe9a8] leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Dream · Design · Shine
        </p>

        {/* COLUMN 1 (Left: x=24..232): Octagonal Gold-Framed Participant Portrait */}
        <div className="absolute top-[86px] left-[24px] z-10 w-[208px] h-[296px]">
          <div
            className="w-full h-full p-[5px] shadow-[0_10px_28px_rgba(4,16,38,0.55)]"
            style={{
              background: 'linear-gradient(180deg, #fff5cc 0%, #e5ad3c 48%, #8f5f10 100%)',
              clipPath:
                'polygon(24% 0%, 76% 0%, 100% 18%, 100% 82%, 76% 100%, 24% 100%, 0% 82%, 0% 18%)',
            }}
          >
            <div
              className="w-full h-full overflow-hidden bg-[#0b2042]"
              style={{
                clipPath:
                  'polygon(24% 0%, 76% 0%, 100% 18%, 100% 82%, 76% 100%, 24% 100%, 0% 82%, 0% 18%)',
              }}
            >
              <SafeImage
                src={photoUrl || '/assets/extracted/cert-portrait.jpg'}
                alt={name}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Golden Ribbon Banner: Participant ★★★★★ */}
          <div className="absolute -bottom-[14px] left-1/2 -translate-x-1/2 w-[220px] flex flex-col items-center">
            <div
              className="w-full py-[5px] px-3 text-center rounded-md border border-[#7c5008] shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
              style={{
                background: 'linear-gradient(180deg, #fff1b8 0%, #f1be4f 50%, #c98c20 100%)',
              }}
            >
              <div
                className="text-[26px] leading-none text-[#071936]"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                Participant
              </div>
              <div className="flex items-center justify-center gap-1 mt-[2px]">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="w-[10.5px] h-[10.5px] fill-[#071936] text-[#071936]" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-left Location Pill */}
        <div className="absolute bottom-[20px] left-[24px] z-10 flex items-center gap-1.5 rounded-full bg-[#071a38] border-[1.5px] border-[#f2c156] px-4 py-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.5)] max-w-[216px]">
          <MapPin className="w-[14px] h-[14px] text-[#f5cf6e] shrink-0" />
          <span className="text-[12px] font-bold text-[#fff4d4] truncate">
            {location || 'New Delhi, India'}
          </span>
        </div>

        {/* COLUMN 2 (Center: x=248..636): Strictly isolated text column — ZERO overlap */}
        <div className="absolute top-[14px] left-[248px] z-10 w-[388px] flex flex-col items-center text-center">
          <CrownMark className="w-[56px] h-[27px] -mb-1" />
          <h2
            className="text-[31px] font-extrabold tracking-[0.06em] leading-none whitespace-nowrap drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
            style={{
              fontFamily: 'var(--font-display)',
              background: 'linear-gradient(180deg, #fff8d6 0%, #f5cf6e 50%, #c98b1e 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            COUTURE D&apos;OR
          </h2>
          <div className="flex items-center gap-2 mt-1 w-[290px]">
            <div className="flex-1 h-[1px] bg-[#f3c861]" />
            <span className="text-[8.5px] font-bold tracking-[0.22em] text-[#fce9b5] whitespace-nowrap">
              FASHION · TALENT · EXCELLENCE
            </span>
            <div className="flex-1 h-[1px] bg-[#f3c861]" />
          </div>

          {/* Golden Banner: CERTIFICATE ★ OF PARTICIPATION ★ */}
          <div
            className="mt-3 relative px-8 py-[7px] rounded-md border-[1.5px] border-[#8b5d10] shadow-[0_6px_18px_rgba(0,0,0,0.34)]"
            style={{
              background: 'linear-gradient(180deg, #fff1ba 0%, #f2c052 50%, #c98b1e 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="absolute -left-[16px] top-[7px] w-[18px] h-[42px] -z-10"
              style={{
                background: 'linear-gradient(180deg, #e0a733, #8f5d0f)',
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 35% 50%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute -right-[16px] top-[7px] w-[18px] h-[42px] -z-10"
              style={{
                background: 'linear-gradient(180deg, #e0a733, #8f5d0f)',
                clipPath: 'polygon(0 0, 100% 0, 65% 50%, 100% 100%, 0 100%)',
              }}
            />
            <div
              className="text-[26px] font-extrabold tracking-[0.06em] text-[#071936] leading-none whitespace-nowrap"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              CERTIFICATE
            </div>
            <div className="text-[10.5px] font-extrabold tracking-[0.18em] text-[#172844] mt-[2px] whitespace-nowrap">
              ★ OF PARTICIPATION ★
            </div>
          </div>

          {/* Certify Copy */}
          <p className="mt-3 text-[14.5px] italic font-serif text-[#20190c]">
            This is to certify that
          </p>
          <p
            className="text-[48px] leading-[1.08] text-[#071936] mt-0.5 w-full max-w-[380px] truncate px-2 py-0.5"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            {name || 'Participant Name'}
          </p>

          <div className="flex items-center gap-2 w-[310px] my-0.5">
            <div className="flex-1 h-[1.5px] bg-gradient-to-r from-transparent to-[#c8932c]" />
            <div className="w-2.5 h-2.5 rotate-45 bg-[#f5cf6e] border border-[#8f5d10]" />
            <div className="flex-1 h-[1.5px] bg-gradient-to-l from-transparent to-[#c8932c]" />
          </div>

          <p className="text-[13px] leading-snug text-[#1b2230] font-semibold max-w-[344px]">
            has successfully participated in the{' '}
            <span className="text-[#8e5b0a] font-extrabold">COUTURE D&apos;OR Fashion Event</span>
            <br />
            as a
          </p>

          {/* Laurel-flanked Navy & Gold Category Ribbon */}
          <div className="mt-1.5 flex items-center justify-center gap-2">
            <LaurelSide className="w-[22px] h-[38px]" />
            <span className="bg-[#071a38] border-[2px] border-[#e8b449] text-[#ffe599] font-serif italic font-bold text-[19px] px-8 py-1 rounded-md shadow-md whitespace-nowrap">
              {category || 'Model'}
            </span>
            <LaurelSide flip className="w-[22px] h-[38px]" />
          </div>

          <p className="mt-2 text-[12px] italic font-serif text-[#202938] max-w-[310px] leading-snug">
            and has showcased exceptional talent,
            <br />
            creativity and passion for fashion.
          </p>

          {/* Signatures + Gold Center Seal */}
          <div className="w-full max-w-[374px] grid grid-cols-3 items-end gap-2 mt-2.5">
            <div className="text-center">
              <p
                className="text-[25px] leading-none text-[#071936]"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                Mehta
              </p>
              <div className="h-[1.5px] bg-[#0c2347] my-1" />
              <div className="text-[10.5px] font-extrabold text-[#071936]">Organizer</div>
              <div className="text-[8.5px] font-semibold text-[#364459]">COUTURE D&apos;OR</div>
              <div className="text-[8px] text-[#55647b]">Fashion Event</div>
            </div>

            <div className="flex justify-center">
              <SafeImage
                src="/assets/extracted/cert-seal.jpg"
                alt="Official Gold Seal"
                className="w-[68px] h-[68px] object-contain rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.4)]"
              />
            </div>

            <div className="text-center">
              <p
                className="text-[25px] leading-none text-[#071936]"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                A. Arora
              </p>
              <div className="h-[1.5px] bg-[#0c2347] my-1" />
              <div className="text-[10.5px] font-extrabold text-[#071936]">Event Director</div>
              <div className="text-[8.5px] font-semibold text-[#364459]">COUTURE D&apos;OR</div>
              <div className="text-[8px] text-[#55647b]">&nbsp;</div>
            </div>
          </div>
        </div>

        {/* COLUMN 3 (Right: x=650..782): Feathered Golden Crown Emblem — clean, ZERO box overlap */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[116px] left-[648px] z-0 w-[132px] h-[242px] flex flex-col items-center justify-center rounded-2xl overflow-hidden"
        >
          <SafeImage
            src="/assets/extracted/cert-statue.jpg"
            alt=""
            className="w-full h-full object-contain object-center opacity-85 mask-fade-edges"
          />
        </div>

        {/* Bottom-right QR Code & Certificate ID */}
        <div className="absolute bottom-[18px] right-[20px] z-10 flex flex-col items-center">
          <QrCodeSvg
            value={certId || 'CD-2026-001'}
            className="w-[74px] h-[74px] border-[2px] border-[#c8932c] shadow-md"
          />
          <div className="text-[9.5px] font-bold text-[#1b2434] mt-1 leading-none">
            Certificate ID
          </div>
          <div className="text-[11px] font-extrabold text-[#071936] tabular-nums leading-tight">
            {certId || 'CD-2026-001'}
          </div>
        </div>
      </div>
    </div>
  );
}
