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
      <section className="relative px-4 pt-1 pb-2 grid grid-cols-12 items-center">
        <div className="col-span-8 pr-2">
          <h1 className="gold-text-script text-[54px] sm:text-[64px] leading-[0.82]">Awards</h1>
          <div className="mt-2">
            <p className="text-[10px] font-semibold tracking-[0.22em] text-[#fce597]">
              DREAM · DESIGN · SHINE
            </p>
            <p className="text-[15px] italic text-[#fff4d6] font-serif leading-snug mt-1">
              Honoring Talent, Inspiring Fashion
            </p>
          </div>
        </div>
        <div className="col-span-4 flex justify-end">
          <SafeImage
            src="/assets/extracted/hero-queen-awards-trophy.jpg"
            alt="Couture D'Or Golden Star Trophy"
            className="h-[155px] sm:h-[185px] w-auto object-contain mask-fade-edges drop-shadow-[0_0_24px_rgba(243,200,97,0.5)]"
          />
        </div>
      </section>

      {/* Award Categories Ribbon */}
      <section className="px-3 pt-1">
        <div className="flex justify-center -mb-3 relative z-10">
          <div className="gold-card-glow rounded-full px-5 py-1.5 inline-flex items-center gap-2">
            <Star className="w-3.5 h-3.5 fill-[#f5cf6e] text-[#f5cf6e]" />
            <span
              className="gold-text text-[13px] font-bold tracking-[0.08em]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              AWARD CATEGORIES
            </span>
            <Star className="w-3.5 h-3.5 fill-[#f5cf6e] text-[#f5cf6e]" />
          </div>
        </div>

        <div className="gold-card rounded-[20px] pt-6 pb-3 px-2">
          <div className="grid grid-cols-5 gap-1.5">
            {AWARD_CATEGORIES.map((cat) => {
              const active = cat.id === selectedId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedId(cat.id)}
                  className={`rounded-[14px] px-1 py-2.5 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                    active ? 'gold-btn shadow-[0_0_20px_rgba(243,200,97,0.55)]' : 'bg-[#120d06] border border-[#f3c861]/35 text-[#fff2cc] hover:border-[#f3c861]'
                  }`}
                >
                  <div className="inline-flex items-center justify-center gap-0.5 mb-1">
                    <LaurelSide className={`w-2 h-6 ${active ? 'opacity-60' : ''}`} />
                    <AwardIcon type={cat.iconType} className="w-5 h-5" />
                    <LaurelSide flip className={`w-2 h-6 ${active ? 'opacity-60' : ''}`} />
                  </div>
                  <span className="text-[9.5px] sm:text-[10.5px] font-bold leading-tight">
                    {cat.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Prize Structure */}
      <section className="px-3 pt-5 pb-2 flex-1">
        <div className="flex justify-center -mb-3 relative z-10">
          <div className="gold-card-glow rounded-full px-6 py-1.5 inline-flex items-center gap-2">
            <LaurelSide className="w-3.5 h-6" />
            <span
              className="gold-text text-[14px] font-bold tracking-[0.08em]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              PRIZE STRUCTURE
            </span>
            <LaurelSide flip className="w-3.5 h-6" />
          </div>
        </div>

        <div className="gold-card rounded-[22px] pt-6 pb-4 px-2">
          <div className="grid grid-cols-5 divide-x divide-[#f3c861]/30">
            {AWARD_CATEGORIES.map((cat) => {
              const active = cat.id === selectedId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedId(cat.id)}
                  className={`px-1 py-1.5 flex flex-col items-center text-center cursor-pointer transition-all rounded-lg ${
                    active ? 'bg-[#f3c861]/10' : 'hover:bg-[#f3c861]/5'
                  }`}
                >
                  <span className="text-[9px] sm:text-[10.5px] font-bold text-[#fff3d2] leading-tight min-h-[26px] flex items-center justify-center">
                    {cat.shortTitle}
                  </span>

                  <div className="inline-flex items-center justify-center gap-0.5 my-2">
                    <LaurelSide className="w-2.5 h-7" />
                    <AwardIcon type={cat.iconType} className="w-6 h-6 text-[#ffe494]" />
                    <LaurelSide flip className="w-2.5 h-7" />
                  </div>

                  <div className="gold-btn rounded-xl w-full py-1.5 px-0.5 tabular-nums">
                    <div className="text-[8.5px] font-bold leading-none">1st Prize</div>
                    <div className="text-[10px] sm:text-[11px] font-extrabold mt-0.5 leading-none">
                      {cat.firstPrize}
                    </div>
                  </div>

                  <div className="mt-2 tabular-nums">
                    <div className="text-[8.5px] text-[#e7d4a2]">2nd Prize</div>
                    <div className="text-[10px] sm:text-[11px] font-bold text-white leading-tight">
                      {cat.secondPrize}
                    </div>
                  </div>

                  <div className="mt-1.5 tabular-nums">
                    <div className="text-[8.5px] text-[#e7d4a2]">3rd Prize</div>
                    <div className="text-[10px] sm:text-[11px] font-bold text-white leading-tight">
                      {cat.thirdPrize}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Criteria Callout */}
          <div className="mt-3 mx-1 rounded-xl border border-[#f3c861]/30 bg-[#120c04]/90 px-3.5 py-2.5 text-center">
            <p className="text-[11.5px] font-semibold text-[#fce597]">{selected.title}</p>
            <p className="text-[11px] text-[#f2e4bc] mt-0.5">{selected.criteria}</p>
          </div>
        </div>

        {/* Winner Only Banner */}
        <div className="mt-3 flex justify-center">
          <div className="gold-card-glow rounded-full px-8 py-1.5 inline-flex items-center gap-3">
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
