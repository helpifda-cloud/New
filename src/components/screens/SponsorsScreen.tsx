import React, { useState } from 'react';
import { X } from 'lucide-react';
import { SPONSORS, type ScreenId, type SponsorItem } from '../../data/coutureData';
import { BottomNav, SafeImage, ScreenHeader } from '../CoutureChrome';

interface SponsorsScreenProps {
  unreadCount: number;
  onBack: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
}

export function SponsorsScreen({ unreadCount, onBack, onNavigate, onOpenNotifications }: SponsorsScreenProps) {
  const [selected, setSelected] = useState<SponsorItem | null>(null);

  return (
    <div className="min-h-full flex flex-col luxury-stage-bg gold-ribbon-wave screen-enter">
      <ScreenHeader
        mode="back"
        compactBrand={true}
        unreadCount={unreadCount}
        onMenu={() => {}}
        onBack={onBack}
        onOpenNotifications={onOpenNotifications}
      />

      {/* Sponsors Hero */}
      <div className="relative px-3 pt-1 pb-2 flex items-center justify-between gap-2">
        <SafeImage
          src="/assets/extracted/sponsors-silhouette.jpg"
          alt="Golden Gown Silhouette"
          className="hidden sm:block w-20 h-28 object-contain mask-fade-edges shrink-0"
        />
        <div className="flex-1 text-center">
          <div className="flex items-center justify-center gap-2">
            <div className="h-[1.5px] w-8 bg-gradient-to-r from-transparent to-[#f5cf6e]" />
            <h1 className="gold-text-script text-[52px] sm:text-[60px] leading-[1.15] py-1 px-1">
              Sponsors
            </h1>
            <div className="h-[1.5px] w-8 bg-gradient-to-l from-transparent to-[#f5cf6e]" />
          </div>
          <p className="text-[14.5px] italic font-bold text-[#fff4d6] font-serif">
            Our Esteemed Partners
          </p>
          <p className="text-[11.5px] italic text-[#f5dfa4] mt-1">
            &ldquo;Together for a More Stylish Tomorrow&rdquo;
          </p>
        </div>
        <SafeImage
          src="/assets/extracted/sponsors-trophy.jpg"
          alt="Golden Sponsor Trophy"
          className="hidden sm:block w-20 h-28 object-contain mask-fade-edges shrink-0"
        />
      </div>

      {/* Responsive Sponsor Logo Cards */}
      <div className="px-3.5 pt-2 grid grid-cols-2 sm:grid-cols-3 gap-3 flex-1 content-start">
        {SPONSORS.map((sp) => (
          <button
            key={sp.id}
            type="button"
            onClick={() => setSelected(sp)}
            className="flex flex-col items-center group cursor-pointer active:scale-95 transition-transform"
          >
            <div className="w-full aspect-[16/10] bg-white rounded-xl border-2 border-[#f2c459] shadow-[0_0_18px_rgba(243,200,97,0.22)] overflow-hidden p-1.5 group-hover:scale-[1.03] transition-transform">
              <SafeImage
                src={sp.logo}
                alt={sp.name}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="-mt-2.5 relative z-10 gold-btn rounded-md px-2.5 py-1 text-[10.5px] font-extrabold text-center leading-tight w-[94%] shadow-md truncate">
              {sp.tier}
            </span>
          </button>
        ))}
      </div>

      {/* Thank You Footer */}
      <div className="px-4 py-4 text-center">
        <p className="gold-text-script text-[44px] sm:text-[50px] leading-[1.15] py-1">Thank You!</p>
        <p className="text-[12px] font-medium text-[#fff4d4] mt-1">
          To Our Sponsors for Being a Part of
        </p>
        <div className="flex items-center justify-center gap-3 mt-1">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#f5cf6e]" />
          <span
            className="gold-text text-[15px] font-bold tracking-[0.08em]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            COUTURE D&apos;OR
          </span>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#f5cf6e]" />
        </div>
      </div>

      <BottomNav active="sponsors" onNavigate={onNavigate} />

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="gold-card-glow rounded-[24px] max-w-sm w-full p-5 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close sponsor details"
              className="absolute top-3 right-3 w-8 h-8 rounded-full gold-outline-btn flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4 text-[#fce597]" />
            </button>
            <div className="bg-white rounded-xl p-2 border-2 border-[#f3c861] max-w-[230px] mx-auto mt-2">
              <SafeImage src={selected.logo} alt={selected.name} className="w-full h-24 object-contain" />
            </div>
            <span className="inline-block gold-btn rounded-full px-4 py-1 text-[11px] font-bold mt-3">
              {selected.tier}
            </span>
            <h3 className="text-[20px] font-bold text-white font-serif mt-2">{selected.name}</h3>
            <p className="text-[13px] text-[#f4e4bc] mt-2 leading-relaxed">{selected.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
