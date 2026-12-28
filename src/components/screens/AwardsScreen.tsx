import React, { useState } from 'react';
import { Award, Crown, Scissors, Sparkles, Star } from 'lucide-react';
import { AWARD_CATEGORIES, type AwardCategory, type ScreenId } from '../../data/coutureData';
import { BottomNav, LaurelSide, SafeImage, ScreenHeader, TaglineBar } from '../CoutureChrome';

interface AwardsScreenProps {
  unreadCount: number;
  onBack: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
}

function AwardIcon({ type, className = 'w-7 h-7' }: { type: AwardCategory['iconType']; className?: string }) {
  switch (type) {
    case 'designer':
      return <Scissors className={className} />;
    case 'model':
      return <Crown className={className} />;
    case 'collection':
      return <Sparkles className={className} />;
    case 'costume':
      return <Award className={className} />;
    default:
      return <Star className={className} />;
  }
}

export function AwardsScreen({ unreadCount, onBack, onNavigate, onOpenNotifications }: AwardsScreenProps) {
  const [selectedId, setSelectedId] = useState<string>(AWARD_CATEGORIES[0].id);
  const selected = AWARD_CATEGORIES.find((a) => a.id === selectedId) || AWARD_CATEGORIES[0];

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

      {/* Hero Header */}
      <section className="relative px-4 pt-3 pb-3 grid grid-cols-12 items-center">
        <div className="col-span-8 pr-2">
          <h1 className="gold-text-script text-[52px] sm:text-[64px] leading-[1.15] py-1 pr-2">Awards</h1>
          <p className="text-[10.5px] font-semibold tracking-[0.2em] text-[#fce597]">
            DREAM · DESIGN · SHINE
          </p>
          <p className="text-[14px] sm:text-[15.5px] italic text-[#fff4d6] font-serif leading-snug mt-1">
            Honoring Talent, Inspiring Fashion
          </p>
        </div>
        <div className="col-span-4 flex justify-end">
          <SafeImage
            src="/assets/extracted/hero-queen-awards-trophy.jpg"
            alt="Couture D'Or Golden Star Trophy"
            className="h-[135px] sm:h-[185px] w-auto object-contain mask-fade-edges drop-shadow-[0_0_24px_rgba(243,200,97,0.5)]"
          />
        </div>
      </section>

      {/* Award Categories — Swipeable on Mobile, 5-Col on Desktop */}
      <section className="px-3.5 pt-1">
        <div className="flex justify-center mb-3">
          <div className="gold-card-glow rounded-full px-5 py-1.5 inline-flex items-center gap-2">
            <Star className="w-3.5 h-3.5 fill-[#f5cf6e] text-[#f5cf6e]" />
            <span
              className="gold-text text-[12.5px] font-bold tracking-[0.08em]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              AWARD CATEGORIES
            </span>
            <Star className="w-3.5 h-3.5 fill-[#f5cf6e] text-[#f5cf6e]" />
          </div>
        </div>

        <div className="flex sm:grid sm:grid-cols-5 gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {AWARD_CATEGORIES.map((cat) => {
            const active = cat.id === selectedId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={`shrink-0 w-[130px] sm:w-auto rounded-[18px] px-2.5 py-3.5 min-h-[88px] flex flex-col items-center justify-center text-center transition-all cursor-pointer active:scale-95 ${
                  active
                    ? 'gold-btn shadow-[0_0_20px_rgba(243,200,97,0.5)]'
                    : 'gold-card text-[#fff2cc] hover:border-[#f3c861]'
                }`}
              >
                <AwardIcon type={cat.iconType} className="w-6 h-6 mb-1.5" />
                <span className="text-[11.5px] font-bold leading-snug">{cat.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Mobile-First Selected Category Prize Showcase Card */}
      <section className="px-3.5 pt-4 pb-2 flex-1">
        <div className="flex justify-center mb-3">
          <div className="gold-card-glow rounded-full px-6 py-1.5 inline-flex items-center gap-2">
            <LaurelSide className="w-3.5 h-6" />
            <span
              className="gold-text text-[13.5px] font-bold tracking-[0.08em]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              PRIZE STRUCTURE
            </span>
            <LaurelSide flip className="w-3.5 h-6" />
          </div>
        </div>

        {/* Selected Highlighted Card (Awesome on Mobile!) */}
        <div className="gold-card-glow rounded-[24px] p-4 sm:p-5 text-center mb-3.5">
          <div className="inline-flex items-center justify-center gap-2 mb-1">
            <LaurelSide className="w-5 h-9" />
            <AwardIcon type={selected.iconType} className="w-9 h-9 text-[#ffe494]" />
            <LaurelSide flip className="w-5 h-9" />
          </div>
          <h2 className="text-[20px] font-bold text-white font-serif">{selected.title}</h2>
          <p className="text-[13px] text-[#e7d4a2] mt-1 max-w-md mx-auto leading-relaxed">
            {selected.criteria}
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2.5 tabular-nums">
            <div className="gold-btn rounded-2xl py-3 px-2">
              <div className="text-[11px] font-bold">1st Prize</div>
              <div className="text-[15px] sm:text-[18px] font-extrabold mt-0.5 leading-tight">
                {selected.firstPrize}
              </div>
            </div>
            <div className="gold-card rounded-2xl py-3 px-2">
              <div className="text-[11px] text-[#e7d4a2]">2nd Prize</div>
              <div className="text-[15px] sm:text-[18px] font-bold text-white mt-0.5 leading-tight">
                {selected.secondPrize}
              </div>
            </div>
            <div className="gold-card rounded-2xl py-3 px-2">
              <div className="text-[11px] text-[#e7d4a2]">3rd Prize</div>
              <div className="text-[15px] sm:text-[18px] font-bold text-white mt-0.5 leading-tight">
                {selected.thirdPrize}
              </div>
            </div>
          </div>
        </div>

        {/* All Categories Clean Overview List on Mobile, 5-Col Table on Tablet+ */}
        <div className="sm:hidden space-y-2">
          {AWARD_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedId(cat.id)}
              className={`w-full rounded-2xl p-3.5 flex items-center justify-between gap-3 text-left cursor-pointer transition-all ${
                cat.id === selectedId ? 'gold-card-glow' : 'gold-card'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#f3c861]/15 border border-[#f3c861]/60 flex items-center justify-center shrink-0">
                  <AwardIcon type={cat.iconType} className="w-5 h-5 text-[#ffe494]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-bold text-white truncate">{cat.title}</p>
                  <p className="text-[11.5px] text-[#e7d4a2] tabular-nums">
                    2nd {cat.secondPrize} · 3rd {cat.thirdPrize}
                  </p>
                </div>
              </div>
              <div className="gold-btn rounded-xl px-2.5 py-1.5 text-[11.5px] font-extrabold tabular-nums shrink-0">
                {cat.firstPrize}
              </div>
            </button>
          ))}
        </div>

        <div className="hidden sm:block gold-card rounded-[22px] py-4 px-2">
          <div className="grid grid-cols-5 divide-x divide-[#f3c861]/30">
            {AWARD_CATEGORIES.map((cat) => {
              const active = cat.id === selectedId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedId(cat.id)}
                  className={`px-2 py-2 flex flex-col items-center text-center cursor-pointer transition-all rounded-lg ${
                    active ? 'bg-[#f3c861]/12' : 'hover:bg-[#f3c861]/5'
                  }`}
                >
                  <span className="text-[11px] font-bold text-[#fff3d2] leading-tight min-h-[30px] flex items-center justify-center">
                    {cat.shortTitle}
                  </span>
                  <div className="inline-flex items-center justify-center gap-0.5 my-2">
                    <LaurelSide className="w-3 h-7" />
                    <AwardIcon type={cat.iconType} className="w-6 h-6 text-[#ffe494]" />
                    <LaurelSide flip className="w-3 h-7" />
                  </div>
                  <div className="gold-btn rounded-xl w-full py-1.5 px-1 tabular-nums">
                    <div className="text-[9px] font-bold leading-none">1st Prize</div>
                    <div className="text-[11.5px] font-extrabold mt-0.5 leading-none">{cat.firstPrize}</div>
                  </div>
                  <div className="mt-2 tabular-nums">
                    <div className="text-[9px] text-[#e7d4a2]">2nd Prize</div>
                    <div className="text-[11.5px] font-bold text-white leading-tight">{cat.secondPrize}</div>
                  </div>
                  <div className="mt-1.5 tabular-nums">
                    <div className="text-[9px] text-[#e7d4a2]">3rd Prize</div>
                    <div className="text-[11.5px] font-bold text-white leading-tight">{cat.thirdPrize}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Winner Only Banner */}
        <div className="mt-4 flex justify-center">
          <div className="gold-card-glow rounded-full px-8 py-2 inline-flex items-center gap-3">
            <Star className="w-4 h-4 fill-[#f5cf6e] text-[#f5cf6e]" />
            <span className="gold-text text-[18px] italic font-bold font-serif">Winner Only</span>
            <Star className="w-4 h-4 fill-[#f5cf6e] text-[#f5cf6e]" />
          </div>
        </div>
      </section>

      <TaglineBar />
      <BottomNav active="awards" onNavigate={onNavigate} />
    </div>
  );
}
