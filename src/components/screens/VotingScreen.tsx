import React, { useEffect, useMemo, useState } from 'react';
import { Check, CheckSquare, Clock, Heart, Vote } from 'lucide-react';
import {
  formatVotes,
  type Participant,
  type ParticipantCategory,
  type ScreenId,
} from '../../data/coutureData';
import { BottomNav, SafeImage, ScreenHeader } from '../CoutureChrome';

interface VotingScreenProps {
  participants: Participant[];
  votedIds: string[];
  unreadCount: number;
  onBack: () => void;
  onVote: (id: string) => void;
  onSelectParticipant: (id: string) => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
}

const TABS: ('All Participants' | ParticipantCategory)[] = [
  'All Participants',
  'Fashion',
  'Model',
  'Designer',
];

export function VotingScreen({
  participants,
  votedIds,
  unreadCount,
  onBack,
  onVote,
  onSelectParticipant,
  onNavigate,
  onOpenNotifications,
}: VotingScreenProps) {
  const [activeTab, setActiveTab] = useState<'All Participants' | ParticipantCategory>('All Participants');
  const [page, setPage] = useState(0);

  // Live countdown starting at 02d 14h 32m 18s (matching screenshot!)
  const [secondsLeft, setSecondsLeft] = useState(2 * 86400 + 14 * 3600 + 32 * 60 + 18);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const ranked = useMemo(() => {
    const sorted = [...participants].sort((a, b) => b.votes - a.votes);
    return sorted.map((p, idx) => ({ ...p, rank: idx + 1 }));
  }, [participants]);

  const filtered = useMemo(
    () => ranked.filter((p) => activeTab === 'All Participants' || p.category === activeTab),
    [ranked, activeTab],
  );

  const pageSize = 4;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages - 1);
  const visible = filtered.slice(currentPage * pageSize, currentPage * pageSize + pageSize);

  const totalVotesAll = useMemo(
    () => ranked.reduce((sum, p) => sum + p.votes, 0) || 1,
    [ranked],
  );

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

      {/* Hero Voting Title */}
      <div className="relative px-4 pt-1 pb-2 flex items-center justify-between gap-2">
        <div className="flex-1 text-center">
          <div className="inline-flex items-center gap-2.5 justify-center">
            <CheckSquare className="w-9 h-9 text-[#f7cf6a] drop-shadow-[0_0_12px_rgba(243,200,97,0.5)]" />
            <h1
              className="gold-text text-[38px] sm:text-[44px] font-bold leading-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Voting
            </h1>
          </div>
          <p className="text-[14px] italic text-[#fff2cc] font-serif mt-1">
            Support Your Favourite Contestant
          </p>
        </div>
        <SafeImage
          src="/assets/extracted/hero-voting-trophy.jpg"
          alt="Golden Voting Trophy"
          className="hidden sm:block w-24 h-24 object-contain mask-fade-edges gold-float shrink-0"
        />
      </div>

      {/* Category Filter Tabs */}
      <div className="px-3.5 pb-3 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 min-w-max justify-start sm:justify-center sm:mx-auto">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setPage(0);
                }}
                className={`min-h-[42px] px-4 py-2 rounded-full text-[12.5px] font-semibold whitespace-nowrap cursor-pointer active:scale-95 ${
                  isActive ? 'gold-btn' : 'gold-outline-btn text-[#fff2cc]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Countdown Strip */}
      <div className="px-3.5 pb-2.5">
        <div className="gold-card-glow gold-border-aura rounded-[22px] sm:rounded-full px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Clock className="w-5 h-5 text-[#f5cf6e] shrink-0" />
            <span className="text-[13px] font-semibold text-[#fff5da] whitespace-nowrap">
              Voting Ends In :
            </span>
          </div>
          <div className="w-full sm:w-auto grid grid-cols-4 sm:flex items-center gap-2 tabular-nums">
            {[
              { val: days, label: 'Days' },
              { val: hours, label: 'Hours' },
              { val: mins, label: 'Min' },
              { val: secs, label: 'Sec' },
            ].map((u) => (
              <div
                key={u.label}
                className="text-center rounded-xl bg-[#071a38]/85 border border-[#f3c861]/30 sm:border-0 sm:bg-transparent py-1.5 sm:py-0 px-2 sm:min-w-[44px]"
              >
                <div className="text-[18px] font-bold text-[#ffe599] leading-none">
                  {String(u.val).padStart(2, '0')}
                </div>
                <div className="text-[10px] text-[#e8d5a1] mt-0.5">{u.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Total Votes & Your Votes Pill Summary */}
      <div className="px-3.5 pb-3.5 flex items-center justify-center gap-2 flex-wrap">
        <span className="gold-card rounded-full px-3.5 py-1 text-[11px] font-semibold text-[#fce597] tabular-nums">
          Total Votes: <strong className="text-white">{formatVotes(totalVotesAll)}</strong>
        </span>
        <span className="gold-card rounded-full px-3.5 py-1 text-[11px] font-semibold text-[#fce597] tabular-nums">
          Your Votes: <strong className="text-white">{votedIds.length}</strong>
        </span>
      </div>

      {/* 2x2 Contestant Vote Grid */}
      <div className="px-3 grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 content-start">
        {visible.map((p, idx) => {
          const hasVoted = votedIds.includes(p.id);
          const sharePct = Math.round((p.votes / totalVotesAll) * 100);
          return (
            <div
              key={p.id}
              style={{ animationDelay: `${idx * 55}ms` }}
              className={`stagger-in rounded-[20px] overflow-hidden grid grid-cols-12 items-stretch relative ${
                p.rank === 1 ? 'gold-card-glow' : 'gold-card'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectParticipant(p.id)}
                className="col-span-6 relative min-h-[176px] cursor-pointer group overflow-hidden"
              >
                <SafeImage
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-0 left-0 gold-btn px-2.5 py-1 rounded-br-xl text-[12.5px] font-extrabold tabular-nums">
                  {p.rank === 1 ? '👑 #1' : `#${p.rank}`}
                </span>
                <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-r from-transparent to-[#091f42]" />
              </button>

              <div className="col-span-6 p-3 flex flex-col justify-center items-center text-center bg-gradient-to-br from-[#091f42] to-[#123466]">
                <button
                  type="button"
                  onClick={() => onSelectParticipant(p.id)}
                  className="text-[18px] font-bold text-white leading-tight font-serif hover:text-[#fce597] transition-colors cursor-pointer"
                >
                  {p.name}
                </button>
                <span className="text-[10px] font-semibold text-[#e7d4a2] mt-0.5">
                  {p.category}
                </span>

                <div className="mt-2 flex items-center gap-1.5 text-[15px] font-bold text-[#fff3d2] tabular-nums">
                  <Heart className="w-4 h-4 text-[#f7cf6a] fill-[#f7cf6a]" />
                  <span>{formatVotes(p.votes)}</span>
                  <span className="text-[10.5px] text-[#e7d4a2]">({sharePct}%)</span>
                </div>

                {/* Live Vote Share Progress Bar */}
                <div className="w-full h-1.5 rounded-full bg-[#071a38] overflow-hidden mt-1.5 border border-[#f3c861]/30">
                  <div
                    className="h-full rounded-full gold-shimmer-bar transition-all duration-500"
                    style={{ width: `${Math.min(100, sharePct * 2.5)}%` }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onVote(p.id)}
                  className={`mt-3 w-full min-h-[44px] rounded-full py-2 px-3 text-[12.5px] font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all ${
                    hasVoted
                      ? 'bg-[#0c264d] border border-[#f5cf6e] text-[#ffe99e]'
                      : 'gold-btn gold-shimmer-cta'
                  }`}
                >
                  {hasVoted ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={3} />
                      Voted
                    </>
                  ) : (
                    <>
                      <Vote className="w-4 h-4" />
                      Vote Now
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Carousel Dots */}
      <div className="flex items-center justify-center gap-2.5 py-4">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setPage(i)}
            aria-label={`Page ${i + 1}`}
            className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
              currentPage === i ? 'gold-btn scale-110' : 'bg-[#8d8267]/60 hover:bg-[#c9b37e]'
            }`}
          />
        ))}
      </div>

      <BottomNav active="voting" onNavigate={onNavigate} />
    </div>
  );
}
