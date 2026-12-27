import React, { useState } from 'react';
import { X } from 'lucide-react';
import { JURY_MEMBERS, type JuryMember, type ScreenId } from '../../data/coutureData';
import { BottomNav, LaurelSide, SafeImage, ScreenHeader } from '../CoutureChrome';

interface JuryScreenProps {
  unreadCount: number;
  onOpenMenu: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
}

export function JuryScreen({ unreadCount, onOpenMenu, onNavigate, onOpenNotifications }: JuryScreenProps) {
  const [selected, setSelected] = useState<JuryMember | null>(null);

  return (
    <div className="min-h-full flex flex-col luxury-stage-bg gold-ribbon-wave screen-enter">
      <ScreenHeader
        mode="menu"
        compactBrand={true}
        unreadCount={unreadCount}
        onMenu={onOpenMenu}
        onBack={() => {}}
        onOpenNotifications={onOpenNotifications}
      />

      {/* Jury Hero */}
      <div className="relative px-3 pt-1 pb-2 flex items-center justify-between">
        <SafeImage
          src="/assets/extracted/hero-queen-jury.jpg"
          alt="Couture D'Or Jury Showcase"
          className="hidden sm:block w-24 h-28 object-cover object-top rounded-2xl mask-fade-edges shrink-0"
        />
        <div className="flex-1 text-center">
          <div className="inline-flex items-center justify-center gap-2">
            <LaurelSide className="w-6 h-12" />
            <h1 className="gold-text-script text-[54px] sm:text-[62px] leading-[0.82] px-1">
              Jury
            </h1>
            <LaurelSide flip className="w-6 h-12" />
          </div>
          <p className="text-[13px] italic text-[#fff2cc] font-serif mt-1.5">
            Vision · Expertise · Excellence
          </p>
        </div>
        <SafeImage
          src="/assets/extracted/hero-trophy-jury.jpg"
          alt="Golden Trophy"
          className="hidden sm:block w-20 h-28 object-contain mask-fade-edges shrink-0"
        />
      </div>

      {/* 3x2 Jury Grid */}
      <div className="px-3 pt-2 grid grid-cols-2 sm:grid-cols-3 gap-2.5 flex-1 content-start">
        {JURY_MEMBERS.map((member) => (
          <button
            key={member.id}
            type="button"
            onClick={() => setSelected(member)}
            className="gold-card rounded-[18px] overflow-hidden flex flex-col hover:border-[#fff0ba] hover:-translate-y-0.5 transition-all cursor-pointer group text-center"
          >
            <div className="w-full aspect-[4/3.6] overflow-hidden bg-[#120d06]">
              <SafeImage
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="gold-btn w-full py-2 px-2">
              <h3 className="text-[12.5px] sm:text-[13px] font-extrabold text-[#160e02] leading-tight truncate">
                {member.name}
              </h3>
              <p className="text-[10px] font-semibold text-[#2d1d05] leading-tight truncate mt-0.5">
                {member.role}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Quote Box */}
      <div className="px-3 py-4">
        <div className="gold-card-glow rounded-2xl sm:rounded-full px-4 sm:px-5 py-3 flex items-center justify-center gap-2 text-center">
          <span className="text-[#f5cf6e] text-2xl font-serif leading-none self-start">&ldquo;</span>
          <p className="text-[12.5px] sm:text-[13.5px] italic text-[#fff4d6] font-serif leading-snug">
            Our Esteemed Jury Brings Together Experience, Creativity and a Passion for Fashion.
          </p>
          <span className="text-[#f5cf6e] text-2xl font-serif leading-none self-end">&rdquo;</span>
        </div>
      </div>

      <BottomNav active="jury" onNavigate={onNavigate} />

      {/* Jury Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="gold-card-glow rounded-[24px] max-w-sm w-full max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 shrink-0">
              <SafeImage
                src={selected.image}
                alt={selected.name}
                className="w-full h-full object-cover object-top"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close jury detail"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/75 border border-[#f5cf6e] text-[#fce597] flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 text-center">
              <h3 className="text-[22px] font-bold text-[#fff4d4] font-serif">{selected.name}</h3>
              <p className="text-[12.5px] font-semibold text-[#f5cf6e] mt-0.5">{selected.role}</p>
              <p className="text-[11.5px] text-[#e5d2a1] mt-1">{selected.experience}</p>
              <p className="text-[13.5px] text-[#fff6df] mt-3 leading-relaxed">{selected.bio}</p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="mt-4 min-h-[44px] w-full gold-btn rounded-full px-6 py-2.5 text-[13.5px] font-bold cursor-pointer active:scale-[0.98] transition-transform"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
