import React, { useMemo, useState } from 'react';
import { ChevronRight, Trophy, Users } from 'lucide-react';
import type { Participant, ScreenId } from '../../data/coutureData';
import { BottomNav, LaurelSide, SafeImage, ScreenHeader } from '../CoutureChrome';

interface ResultsScreenProps {
  participants: Participant[];
  unreadCount: number;
  onOpenMenu: () => void;
  onSelectParticipant: (id: string) => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
}

export function ResultsScreen({
  participants,
  unreadCount,
  onOpenMenu,
  onSelectParticipant,
  onNavigate,
  onOpenNotifications,
}: ResultsScreenProps) {
  const [showAll, setShowAll] = useState(false);

  const sorted = useMemo(() => [...participants].sort((a, b) => b.votes - a.votes), [participants]);
  const totalVotes = useMemo(() => sorted.reduce((acc, p) => acc + p.votes, 0) || 1, [sorted]);

  const first = sorted[0];
  const second = sorted[1];
  const third = sorted[2];
  const visibleRows = showAll ? sorted : sorted.slice(0, 5);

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

      {/* Result Script Title */}
      <div className="text-center px-4 pt-1">
        <div className="inline-flex items-center justify-center gap-2">
          <LaurelSide className="w-6 h-11" />
          <h1 className="gold-text-script text-[54px] sm:text-[62px] leading-[1.15] py-1 px-2">
            Result
          </h1>
          <LaurelSide flip className="w-6 h-11" />
        </div>
        <div className="flex items-center justify-center gap-2.5 mt-1">
          <div className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#f3c861]" />
          <p className="text-[13px] italic text-[#fff2cc] font-serif">
            Celebrating Excellence in Fashion
          </p>
          <div className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#f3c861]" />
        </div>
      </div>

      {/* Golden Winner Podium */}
      <section className="relative px-3 pt-4 pb-2 overflow-hidden">
        <div className="relative grid grid-cols-3 items-end gap-1.5 sm:gap-2.5 max-w-[540px] mx-auto pt-4">
          {/* 2nd Place */}
          {second && (
            <button
              type="button"
              onClick={() => onSelectParticipant(second.id)}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="relative w-full max-w-[118px] aspect-[4/4.3] rounded-t-2xl overflow-hidden border border-[#f5cf6e]/40 shadow-[0_0_20px_rgba(243,200,97,0.2)]">
                <SafeImage
                  src={second.podiumImage || second.image}
                  alt={second.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="w-full rounded-t-xl border border-[#f5cf6e]/80 bg-gradient-to-b from-[#6b4914] via-[#2e1e06] to-[#0c0803] pt-2 pb-2 px-1 text-center shadow-[0_-4px_18px_rgba(243,200,97,0.25)]">
                <div className="inline-flex items-center justify-center gap-0.5">
                  <LaurelSide className="w-3.5 h-6" />
                  <span className="gold-text text-[18px] font-bold font-serif leading-none">2nd</span>
                  <LaurelSide flip className="w-3.5 h-6" />
                </div>
                <p className="text-[11.5px] font-bold text-white leading-tight mt-1 truncate">
                  {second.name}
                </p>
                <p className="text-[10px] text-[#f5dc9f]">{second.category}</p>
              </div>
            </button>
          )}

          {/* 1st Place */}
          {first && (
            <button
              type="button"
              onClick={() => onSelectParticipant(first.id)}
              className="flex flex-col items-center -mt-6 group cursor-pointer"
            >
              <div className="relative w-full max-w-[136px] aspect-[4/4.6] rounded-t-2xl overflow-hidden border-2 border-[#ffe599] shadow-[0_0_28px_rgba(243,200,97,0.48)]">
                <SafeImage
                  src={first.podiumImage || first.image}
                  alt={first.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="w-full rounded-t-xl border-2 border-[#ffe599] bg-gradient-to-b from-[#9c6d1d] via-[#3e2808] to-[#0d0903] pt-2.5 pb-2.5 px-1 text-center shadow-[0_-6px_26px_rgba(243,200,97,0.45)]">
                <div className="inline-flex items-center justify-center gap-0.5">
                  <LaurelSide className="w-4 h-7" />
                  <span className="gold-text text-[22px] font-bold font-serif leading-none">1st</span>
                  <LaurelSide flip className="w-4 h-7" />
                </div>
                <p className="text-[12.5px] font-bold text-white leading-tight mt-1 truncate">
                  {first.name}
                </p>
                <p className="text-[10.5px] text-[#ffe9a8]">{first.category}</p>
              </div>
            </button>
          )}

          {/* 3rd Place */}
          {third && (
            <button
              type="button"
              onClick={() => onSelectParticipant(third.id)}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="relative w-full max-w-[118px] aspect-[4/4.3] rounded-t-2xl overflow-hidden border border-[#f5cf6e]/40 shadow-[0_0_20px_rgba(243,200,97,0.2)]">
                <SafeImage
                  src={third.podiumImage || third.image}
                  alt={third.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="w-full rounded-t-xl border border-[#f5cf6e]/80 bg-gradient-to-b from-[#6b4914] via-[#2e1e06] to-[#0c0803] pt-2 pb-2 px-1 text-center shadow-[0_-4px_18px_rgba(243,200,97,0.25)]">
                <div className="inline-flex items-center justify-center gap-0.5">
                  <LaurelSide className="w-3.5 h-6" />
                  <span className="gold-text text-[18px] font-bold font-serif leading-none">3rd</span>
                  <LaurelSide flip className="w-3.5 h-6" />
                </div>
                <p className="text-[11.5px] font-bold text-white leading-tight mt-1 truncate">
                  {third.name}
                </p>
                <p className="text-[10px] text-[#f5dc9f]">{third.category}</p>
              </div>
            </button>
          )}
        </div>
        <div className="gold-divider-line w-full" />
      </section>

      {/* Final Results Leaderboard Table */}
      <section className="px-3 pt-4 pb-3 flex-1">
        <div className="relative gold-card-glow rounded-[24px] pt-7 pb-4 px-2.5 sm:px-4">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1 rounded-full gold-card-glow whitespace-nowrap">
            <h2 className="gold-text text-[18px] sm:text-[20px] font-bold italic font-serif">Final Results</h2>
          </div>

          <div className="divide-y divide-[#f3c861]/25">
            {visibleRows.map((p, idx) => {
              const rank = idx + 1;
              const pct = ((p.votes / totalVotes) * 100).toFixed(1);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectParticipant(p.id)}
                  className="w-full min-h-[60px] py-2.5 flex items-center gap-2 sm:gap-3 text-left hover:bg-[#f3c861]/8 active:bg-[#f3c861]/12 rounded-xl px-1.5 transition-colors cursor-pointer"
                >
                  {/* Rank Badge */}
                  <div className="w-9 sm:w-11 flex items-center justify-center shrink-0">
                    {rank <= 3 ? (
                      <div className="inline-flex items-center">
                        <LaurelSide className="w-2 h-5 sm:w-2.5 sm:h-6" />
                        <span className="gold-text text-[16px] sm:text-[17px] font-bold tabular-nums px-0.5">{rank}</span>
                        <LaurelSide flip className="w-2 h-5 sm:w-2.5 sm:h-6" />
                      </div>
                    ) : (
                      <span className="w-7 h-7 rounded-full border border-[#f5cf6e]/80 flex items-center justify-center text-[13px] font-bold text-[#fce597] tabular-nums">
                        {rank}
                      </span>
                    )}
                  </div>

                  {/* Avatar */}
                  <SafeImage
                    src={p.image}
                    alt={p.name}
                    className="w-10 h-10 rounded-full object-cover object-top border border-[#f5cf6e] shrink-0"
                  />

                  {/* Name & Category */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[13.5px] font-bold text-white truncate max-w-[140px] sm:max-w-none">{p.name}</span>
                      <span className="gold-btn rounded-full px-2 py-0.5 text-[9.5px] font-bold leading-none shrink-0">
                        {p.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-[#f9e1a0] mt-0.5 tabular-nums sm:hidden">
                      <Users className="w-3 h-3" />
                      <span>{p.votes.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Votes (desktop/sm) */}
                  <div className="hidden sm:flex items-center gap-1 text-[13px] font-semibold text-[#fff1ca] w-[72px] justify-end tabular-nums shrink-0">
                    <Users className="w-3.5 h-3.5 text-[#f5cf6e]" />
                    <span>{p.votes.toLocaleString()}</span>
                  </div>

                  {/* Progress Bar & Percentage */}
                  <div className="w-[68px] sm:w-[110px] shrink-0">
                    <div className="text-right text-[12px] font-bold text-[#fff4d4] tabular-nums">
                      {pct}%
                    </div>
                    <div className="h-2 rounded-full bg-[#241b0c] overflow-hidden mt-1 border border-[#f3c861]/25">
                      <div
                        className="h-full rounded-full gold-shimmer-bar transition-all duration-500"
                        style={{ width: `${Math.min(100, Number(pct) * 2.2)}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              className="min-h-[44px] gold-outline-btn rounded-full px-6 py-2 text-[13px] font-bold inline-flex items-center gap-2 cursor-pointer active:scale-[0.98] transition-transform"
            >
              <Trophy className="w-4 h-4 text-[#f5cf6e]" />
              {showAll ? 'Show Top 5' : 'View All Results'}
              <ChevronRight className="w-4 h-4 text-[#f5cf6e]" />
            </button>
          </div>
        </div>
      </section>

      <BottomNav active="results" onNavigate={onNavigate} />
    </div>
  );
}
