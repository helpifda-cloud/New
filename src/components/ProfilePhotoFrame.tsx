import React from 'react';
import type { ProfileFrameId } from '../data/coutureData';
import { SafeImage } from './CoutureChrome';

export interface FramePreset {
  id: ProfileFrameId;
  name: string;
  description: string;
}

export const PROFILE_FRAME_PRESETS: FramePreset[] = [
  {
    id: 'rectangle-gold',
    name: 'Rectangle Gold',
    description: 'Clean rectangular 24K gold double frame ready for portrait or custom PNG',
  },
  {
    id: 'classic-gold',
    name: 'Classic Foil',
    description: 'Minimalist double-line metallic 24K gold bevel',
  },
  {
    id: 'royal-baroque',
    name: 'Royal Baroque',
    description: 'Ornate gold double arch with crown crest & corner gems',
  },
  {
    id: 'diamond-arch',
    name: 'Diamond Arch',
    description: 'Beveled cathedral arch with radiant corner facets',
  },
  {
    id: 'laurel-crest',
    name: 'Laurel Crest',
    description: 'Gala portrait border wrapped in twin gold laurels',
  },
  {
    id: 'custom-png',
    name: 'Custom PNG',
    description: 'Admin-uploaded transparent rectangular PNG overlay frame',
  },
];

interface ProfilePhotoFrameProps {
  src: string;
  alt: string;
  frameId: ProfileFrameId;
  customFramePng?: string | null;
  className?: string;
}

export function ProfilePhotoFrame({
  src,
  alt,
  frameId,
  customFramePng,
  className = '',
}: ProfilePhotoFrameProps) {
  const showCustomPng = frameId === 'custom-png' && Boolean(customFramePng);
  const isRectangle =
    frameId === 'rectangle-gold' || frameId === 'classic-gold' || frameId === 'custom-png';

  return (
    <div className={`relative select-none ${className}`}>
      {/* Ambient gold backlight behind portrait */}
      <div
        aria-hidden="true"
        className="absolute -inset-1.5 rounded-[24px] bg-gradient-to-b from-[#f7cf6a]/25 via-[#b87b16]/12 to-transparent blur-lg pointer-events-none"
      />

      {/* Base Portrait Container */}
      <div
        className={`relative w-full h-full overflow-hidden bg-[#081d3f] ${
          frameId === 'rectangle-gold'
            ? 'rounded-[14px] p-[3px] bg-gradient-to-b from-[#fff5cf] via-[#e2aa3d] to-[#8f6012] shadow-[0_0_24px_rgba(243,200,97,0.34)]'
            : frameId === 'diamond-arch'
              ? 'rounded-t-[130px] rounded-b-[24px] p-[3px] bg-gradient-to-b from-[#fff5cf] via-[#e2aa3d] to-[#8a5b10] shadow-[0_0_28px_rgba(243,200,97,0.36)]'
              : frameId === 'laurel-crest'
                ? 'rounded-full p-[3.5px] bg-gradient-to-b from-[#fff5cf] via-[#f0bc4d] to-[#9b6a15] shadow-[0_0_30px_rgba(243,200,97,0.4)]'
                : frameId === 'classic-gold'
                  ? 'rounded-[18px] p-[3px] bg-gradient-to-b from-[#fff2bd] via-[#e2aa3d] to-[#9b6a15] shadow-[0_0_24px_rgba(243,200,97,0.3)]'
                  : frameId === 'custom-png'
                    ? 'rounded-[14px] p-0 shadow-[0_0_24px_rgba(243,200,97,0.28)]'
                    : 'rounded-tl-[26px] rounded-tr-[110px] rounded-br-[26px] rounded-bl-[26px] p-[3px] bg-gradient-to-b from-[#fff4c4] via-[#e2aa3d] to-[#8f6012] shadow-[0_0_32px_rgba(243,200,97,0.42)]'
        }`}
      >
        <SafeImage
          src={src}
          alt={alt}
          className={`w-full h-full object-cover object-top ${
            frameId === 'rectangle-gold'
              ? 'rounded-[11px]'
              : frameId === 'diamond-arch'
                ? 'rounded-t-[127px] rounded-b-[21px]'
                : frameId === 'laurel-crest'
                  ? 'rounded-full'
                  : frameId === 'classic-gold'
                    ? 'rounded-[15px]'
                    : frameId === 'custom-png'
                      ? 'rounded-[12px]'
                      : 'rounded-tl-[23px] rounded-tr-[107px] rounded-br-[23px] rounded-bl-[23px]'
          }`}
        />

        {/* Subtle inner hairline shimmer */}
        {!showCustomPng && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-[7px] border border-[#fff3c2]/55 ${
              frameId === 'rectangle-gold'
                ? 'rounded-[8px]'
                : frameId === 'diamond-arch'
                  ? 'rounded-t-[122px] rounded-b-[17px]'
                  : frameId === 'laurel-crest'
                    ? 'rounded-full'
                    : frameId === 'classic-gold'
                      ? 'rounded-[12px]'
                      : 'rounded-tl-[18px] rounded-tr-[102px] rounded-br-[18px] rounded-bl-[18px]'
            }`}
          />
        )}
      </div>

      {/* Rectangle Gold Clean Corner Hairlines */}
      {isRectangle && !showCustomPng && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-0.5 -left-0.5 w-5 h-5 border-t-2 border-l-2 border-[#fff2c2] rounded-tl-[12px]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-0.5 -right-0.5 w-5 h-5 border-t-2 border-r-2 border-[#fff2c2] rounded-tr-[12px]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-0.5 -left-0.5 w-5 h-5 border-b-2 border-l-2 border-[#fff2c2] rounded-bl-[12px]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-0.5 -right-0.5 w-5 h-5 border-b-2 border-r-2 border-[#fff2c2] rounded-br-[12px]"
          />
        </>
      )}

      {/* Ornate SVG Overlays for Legacy Decorative Styles */}
      {frameId === 'royal-baroque' && (
        <>
          <svg
            viewBox="0 0 120 50"
            className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 w-[92px] h-auto drop-shadow-[0_4px_12px_rgba(245,207,110,0.65)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pfCrown" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff8d6" />
                <stop offset="50%" stopColor="#f3c861" />
                <stop offset="100%" stopColor="#9b6a15" />
              </linearGradient>
            </defs>
            <path
              d="M14 40 L24 14 L42 28 L60 6 L78 28 L96 14 L106 40 Z"
              fill="url(#pfCrown)"
              stroke="#fff4c4"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect
              x="18"
              y="38"
              width="84"
              height="7"
              rx="3.5"
              fill="url(#pfCrown)"
              stroke="#70490b"
              strokeWidth="1"
            />
            <circle cx="60" cy="6" r="4" fill="#fff9dc" />
            <circle cx="24" cy="13" r="3" fill="#ffe799" />
            <circle cx="96" cy="13" r="3" fill="#ffe799" />
            <polygon points="60,21 65,28 60,34 55,28" fill="#fffdf2" />
          </svg>

          <svg
            viewBox="0 0 60 60"
            className="pointer-events-none absolute -bottom-2 -left-2 w-12 h-12 drop-shadow-[0_0_8px_rgba(245,207,110,0.65)]"
            aria-hidden="true"
          >
            <path
              d="M6 12 L6 54 L48 54"
              fill="none"
              stroke="#ffe599"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M12 24 L12 48 L36 48" fill="none" stroke="#f3c861" strokeWidth="1.5" />
            <polygon points="6,54 14,46 18,50 10,58" fill="#fff8d6" />
          </svg>

          <svg
            viewBox="0 0 60 60"
            className="pointer-events-none absolute -bottom-2 -right-2 w-12 h-12 -scale-x-100 drop-shadow-[0_0_8px_rgba(245,207,110,0.65)]"
            aria-hidden="true"
          >
            <path
              d="M6 12 L6 54 L48 54"
              fill="none"
              stroke="#ffe599"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M12 24 L12 48 L36 48" fill="none" stroke="#f3c861" strokeWidth="1.5" />
            <polygon points="6,54 14,46 18,50 10,58" fill="#fff8d6" />
          </svg>
        </>
      )}

      {frameId === 'diamond-arch' && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rotate-45 bg-gradient-to-br from-[#fff9dc] via-[#f3c861] to-[#9b6a15] border border-[#fff5cc] shadow-[0_0_14px_rgba(255,232,150,0.9)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-2.5 rounded-full bg-gradient-to-r from-transparent via-[#ffe99e] to-transparent shadow-[0_0_12px_rgba(245,207,110,0.8)]"
          />
        </>
      )}

      {frameId === 'laurel-crest' && (
        <svg
          viewBox="0 0 240 240"
          className="pointer-events-none absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] drop-shadow-[0_0_10px_rgba(245,207,110,0.55)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="laurelRingGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff8d6" />
              <stop offset="50%" stopColor="#f3c861" />
              <stop offset="100%" stopColor="#a87018" />
            </linearGradient>
          </defs>
          <circle
            cx="120"
            cy="120"
            r="110"
            fill="none"
            stroke="url(#laurelRingGrad)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          {[140, 155, 170, 185, 200, 215, 230].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 120 + Math.cos(rad) * 108;
            const y = 120 + Math.sin(rad) * 108;
            return (
              <ellipse
                key={`l-${deg}`}
                cx={x}
                cy={y}
                rx="5"
                ry="9"
                transform={`rotate(${deg + 90} ${x} ${y})`}
                fill="url(#laurelRingGrad)"
              />
            );
          })}
          {[-50, -35, -20, -5, 10, 25, 40].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 120 + Math.cos(rad) * 108;
            const y = 120 + Math.sin(rad) * 108;
            return (
              <ellipse
                key={`r-${deg}`}
                cx={x}
                cy={y}
                rx="5"
                ry="9"
                transform={`rotate(${deg + 90} ${x} ${y})`}
                fill="url(#laurelRingGrad)"
              />
            );
          })}
          <polygon points="120,2 126,11 120,20 114,11" fill="#fff9dc" />
        </svg>
      )}

      {/* Custom Admin-Uploaded Transparent Rectangular PNG Frame Overlay */}
      {showCustomPng && customFramePng && (
        <img
          src={customFramePng}
          alt="Custom profile frame"
          className="pointer-events-none absolute -inset-1.5 w-[calc(100%+12px)] h-[calc(100%+12px)] object-fill z-20"
        />
      )}
    </div>
  );
}
