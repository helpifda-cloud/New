import React, { useMemo, useState } from 'react';
import { ArrowRight, Filter, Heart, Search, Users, X } from 'lucide-react';
import { formatVotes, type Participant, type ParticipantCategory, type ScreenId } from '../../data/coutureData';
import { BottomNav, SafeImage, ScreenHeader } from '../CoutureChrome';

interface ParticipantsScreenProps {
  participants: Participant[];
  unreadCount: number;
  onBack: () => void;
  onNavigate: (screen: ScreenId) => void;
  onSelectParticipant: (id: string) => void;
  onOpenNotifications: () => void;
}

const TABS: ('All Participants' | ParticipantCategory)[] = [
  'All Participants',
  'Fashion',
  'Model',
  'Designer',
];

export function ParticipantsScreen({
  participants,
  unreadCount,
  onBack,
  onNavigate,
  onSelectParticipant,
  onOpenNotifications,
}: ParticipantsScreenProps) {
  const [activeTab, setActiveTab] = useState<'All Participants' | ParticipantCategory>('All Participants');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'votes' | 'name'>('default');
  const [showSort, setShowSort] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = participants.filter((p) => {
      const matchTab = activeTab === 'All Participants' || p.category === activeTab;
      const matchSearch =
        !q || p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return matchTab && matchSearch;
    });
    if (sortBy === 'votes') return [...list].sort((a, b) => b.votes - a.votes);
    if (sortBy === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [participants, activeTab, search, sortBy]);

  return (
    <div className="min-h-full flex flex-col luxury-stage-bg gold-ribbon-wave screen-enter">
      <ScreenHeader
        mode="back"
        compactBrand={false}
        unreadCount={unreadCount}
        onMenu={() => {}}
        onBack={onBack}
        onOpenNotifications={onOpenNotifications}
      />

      {/* Page Heading */}
      <div className="flex items-center justify-center gap-2.5 pt-2 pb-3 px-4">
        <Users className="w-8 h-8 text-[#f7cf6a] drop-shadow-[0_0_12px_rgba(243,200,97,0.5)]" />
        <h1
          className="gold-text text-[30px] sm:text-[34px] font-bold tracking-[0.04em]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Participants
        </h1>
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
                onClick={() => setActiveTab(tab)}
                className={`min-h-[42px] px-4 py-2 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition-all cursor-pointer active:scale-95 ${
                  isActive ? 'gold-btn' : 'gold-outline-btn text-[#fff2cc]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search + Filter */}
      <div className="px-3 pb-4 relative">
        <div className="flex items-center gap-2.5">
          <div className="flex-1 flex items-center gap-2.5 gold-card rounded-full px-4 py-2.5">
            <Search className="w-4.5 h-4.5 text-[#f5cf6e] shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Participants..."
              className="w-full bg-transparent text-[13.5px] text-[#fff6df] placeholder:text-[#cab580] focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="w-6 h-6 rounded-full bg-[#f3c861]/20 text-[#fce597] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setShowSort((s) => !s)}
            aria-label="Sort participants"
            className="w-11 h-11 rounded-full gold-outline-btn flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Filter className="w-5 h-5 text-[#f7cf6a]" />
          </button>
        </div>

        {showSort && (
          <div className="absolute right-3 top-14 z-20 gold-card-glow rounded-2xl p-2 min-w-[160px] flex flex-col gap-1">
            {[
              { id: 'default', label: 'Featured Order' },
              { id: 'votes', label: 'Highest Votes' },
              { id: 'name', label: 'Name (A–Z)' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSortBy(opt.id as 'default' | 'votes' | 'name');
                  setShowSort(false);
                }}
                className={`text-left px-3 py-1.5 rounded-xl text-[12px] font-medium cursor-pointer ${
                  sortBy === opt.id ? 'gold-btn' : 'text-[#fff1c9] hover:bg-[#f3c861]/15'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 2-Column Participant Grid */}
      <div className="px-3 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 content-start">
        {filtered.length === 0 ? (
          <div className="sm:col-span-2 gold-card rounded-2xl p-8 text-center">
            <p className="text-[#fce597] font-semibold">No participants match your search.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setActiveTab('All Participants');
              }}
              className="mt-3 gold-outline-btn rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filtered.map((p, idx) => (
            <div
              key={p.id}
              onClick={() => onSelectParticipant(p.id)}
              style={{ animationDelay: `${Math.min(idx, 6) * 45}ms` }}
              className="stagger-in gold-card rounded-[20px] overflow-hidden grid grid-cols-12 items-stretch hover:border-[#fff0ba] hover:-translate-y-0.5 active:scale-[0.99] transition-all cursor-pointer group"
            >
              <div className="col-span-5 relative min-h-[152px]">
                <SafeImage
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.05] transition-transform duration-300"
                />
                <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/70 border border-[#f5cf6e]/50 text-[10px] font-bold text-[#ffe99e] tabular-nums backdrop-blur-sm">
                  <Heart className="w-2.5 h-2.5 fill-[#f7cf6a] text-[#f7cf6a]" />
                  {formatVotes(p.votes)}
                </span>
                <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-r from-transparent to-[#091f42]" />
              </div>

              <div className="col-span-7 p-3 flex flex-col justify-center items-center text-center bg-gradient-to-br from-[#091f42] to-[#123466]">
                <h3 className="text-[17px] font-bold text-white leading-tight font-serif">
                  {p.name}
                </h3>
                <span className="mt-1.5 inline-block px-3.5 py-0.5 rounded-full border border-[#f3c861] text-[#fff0c4] text-[11px] font-medium">
                  {p.category}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectParticipant(p.id);
                  }}
                  className="mt-2.5 min-h-[40px] gold-btn gold-shimmer-cta rounded-full px-4 py-1.5 text-[11.5px] font-extrabold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer active:scale-95"
                >
                  View Profile
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <BottomNav active="participants" onNavigate={onNavigate} />
    </div>
  );
}
