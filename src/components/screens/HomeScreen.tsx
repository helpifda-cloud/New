import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CalendarDays,
  ChevronRight,
  Crown,
  Flame,
  Handshake,
  Headphones,
  Image as ImageIcon,
  MapPin,
  Play,
  Scale,
  Sparkles,
  Star,
  Trophy,
  Users,
  Vote,
} from 'lucide-react';
import { formatVotes, type Participant, type ScreenId } from '../../data/coutureData';
import { BottomNav, SafeImage, ScreenHeader, TaglineBar } from '../CoutureChrome';
import { RoyalMarquee } from '../LuxuryEffects';

interface HomeScreenProps {
  participants: Participant[];
  ownParticipant: Participant | null;
  unreadCount: number;
  onNavigate: (screen: ScreenId) => void;
  onSelectParticipant: (id: string) => void;
  onOpenMenu: () => void;
  onOpenNotifications: () => void;
  onOpenSplash: () => void;
}

interface SpotlightSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  badge: string;
  location: string;
  ctaLabel: string;
  target: ScreenId;
  image: string;
}

const SPOTLIGHT_SLIDES: SpotlightSlide[] = [
  {
    id: 'finale',
    eyebrow: 'INTERNATIONAL FASHION EVENT',
    title: "COUTURE D'OR 2026",
    subtitle: 'Grand Runway Finale • Red Carpet & Global Press Coverage',
    badge: '25–26 APRIL 2026',
    location: 'NEW DELHI, INDIA',
    ctaLabel: 'Register Now →',
    target: 'register',
    image: '/assets/extracted/home-event-banner.jpg',
  },
  {
    id: 'voting',
    eyebrow: 'PUBLIC CHOICE AWARD',
    title: 'LIVE VOTING OPEN',
    subtitle: 'Support your favourite Model, Designer & Fashion Icon live.',
    badge: 'REAL-TIME RANKING',
    location: 'GLOBAL AUDIENCE',
    ctaLabel: 'Vote Now →',
    target: 'voting',
    image: '/assets/extracted/hero-queen-home.jpg',
  },
  {
    id: 'awards',
    eyebrow: 'PRESTIGIOUS HONOURS',
    title: '₹5 LAKH+ IN PRIZES',
    subtitle: 'Royal crowns, golden trophies, international shoots & QR certificates.',
    badge: '5 AWARD CATEGORIES',
    location: 'OFFICIAL JURY',
    ctaLabel: 'View Awards →',
    target: 'awards',
    image: '/assets/extracted/hero-trophy-home.jpg',
  },
];

export function HomeScreen({
  participants,
  ownParticipant,
  unreadCount,
  onNavigate,
  onSelectParticipant,
  onOpenMenu,
  onOpenNotifications,
  onOpenSplash,
}: HomeScreenProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(2 * 86400 + 14 * 3600 + 32 * 60 + 18);

  useEffect(() => {
    const t = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const rotator = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SPOTLIGHT_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(rotator);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const totalVotes = useMemo(
    () => participants.reduce((sum, p) => sum + p.votes, 0),
    [participants],
  );

  const topThree = useMemo(
    () => [...participants].sort((a, b) => b.votes - a.votes).slice(0, 3),
    [participants],
  );

  const activeSlide = SPOTLIGHT_SLIDES[slideIdx];

  const primaryCards: { id: ScreenId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'participants', label: 'Participants', icon: Users },
    { id: 'voting', label: 'Voting', icon: Vote },
    { id: 'awards', label: 'Awards', icon: Trophy },
    { id: 'sponsors', label: 'Sponsors', icon: Handshake },
    { id: 'jury', label: 'Jury', icon: Scale },
  ];

  const roundShortcuts: { id: ScreenId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'results', label: 'Results', icon: Star },
    { id: 'certificate', label: 'Certificate', icon: Award },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'videos', label: 'Videos', icon: Play },
    { id: 'support', label: 'Support', icon: Headphones },
  ];

  return (
    <div className="min-h-full flex flex-col luxury-stage-bg gold-ribbon-wave screen-enter">
      <ScreenHeader
        mode="menu"
        compactBrand={true}
        unreadCount={unreadCount}
        onMenu={onOpenMenu}
        onBack={() => {}}
        onOpenNotifications={onOpenNotifications}
        onBrandClick={onOpenSplash}
      />

      {/* Responsive 16:9 Full-Bleed Haute-Couture Hero Banner */}
      <section className="px-3.5 pt-2.5 pb-1">
        <div className="relative w-full aspect-[16/9] min-h-[198px] sm:min-h-[260px] rounded-[22px] overflow-hidden border border-[#f5cf6e]/45 shadow-[0_12px_32px_rgba(2,10,26,0.55)] flex items-center bg-[#061630]">
          {/* Background Queen image positioned gracefully on right */}
          <div className="absolute inset-y-0 right-0 w-[62%] sm:w-[56%] pointer-events-none">
            <SafeImage
              src="/assets/extracted/hero-queen-home.jpg"
              alt="Couture D'Or Royal Queen"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#061630] via-[#061630]/65 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061630]/80 via-transparent to-[#061630]/25" />
          </div>

          <div className="relative z-10 px-4 py-3 max-w-[68%] sm:max-w-[56%] stagger-in">
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-[#f5cf6e]/55 bg-[#081d3e]/90 backdrop-blur-sm mb-1">
              <Sparkles className="w-2.5 h-2.5 text-[#ffe599]" />
              <span className="text-[8.5px] sm:text-[9.5px] font-bold tracking-[0.18em] text-[#fce597] uppercase">
                Season 2026
              </span>
            </div>

            <p className="gold-text-script text-[26px] sm:text-[38px] leading-[1.02] pb-0.5 pr-2">
              Welcome to
            </p>
            <h1
              className="gold-text text-[23px] sm:text-[38px] font-bold leading-[0.98] tracking-[0.04em] drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              COUTURE D&apos;OR
            </h1>
            <p className="text-[11px] sm:text-[15px] italic text-[#fff4d6] leading-snug font-serif mt-0.5">
              Where Fashion Meets Excellence
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="gold-btn gold-shimmer-cta rounded-full px-3.5 sm:px-5 py-1.5 sm:py-2.5 min-h-[36px] sm:min-h-[42px] text-[11.5px] sm:text-[13px] font-extrabold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer active:scale-95"
              >
                Register Now
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('voting')}
                className="gold-outline-btn rounded-full px-3 sm:px-4 py-1.5 sm:py-2.5 min-h-[36px] sm:min-h-[42px] text-[11.5px] sm:text-[12.5px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer active:scale-95"
              >
                <Vote className="w-3.5 h-3.5 text-[#f5cf6e]" />
                Live Vote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Moving Runway Marquee */}
      <RoyalMarquee />

      {/* Live Stats Ribbon */}
      <section className="px-3.5 pt-3.5 pb-2">
        <div className="grid grid-cols-3 gap-2">
          <div className="gold-card rounded-2xl py-2.5 px-2 text-center">
            <div className="gold-text text-[18px] sm:text-[21px] font-extrabold tabular-nums leading-none">
              {participants.length}
            </div>
            <div className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.08em] text-[#e7d4a2] uppercase mt-1">
              Contestants
            </div>
          </div>
          <div className="gold-card-glow rounded-2xl py-2.5 px-2 text-center">
            <div className="gold-text text-[18px] sm:text-[21px] font-extrabold tabular-nums leading-none">
              {formatVotes(totalVotes)}
            </div>
            <div className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.08em] text-[#ffe9a8] uppercase mt-1">
              Live Votes
            </div>
          </div>
          <div className="gold-card rounded-2xl py-2.5 px-2 text-center">
            <div className="gold-text text-[18px] sm:text-[21px] font-extrabold tabular-nums leading-none">
              ₹5L+
            </div>
            <div className="text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.08em] text-[#e7d4a2] uppercase mt-1">
              Prize Pool
            </div>
          </div>
        </div>
      </section>

      {/* Primary Action Cards — Ivory Cream with Dark Navy circular badges matching approved screenshot */}
      <section className="px-3.5 py-2.5">
        <div className="flex sm:grid sm:grid-cols-5 gap-2.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1">
          {primaryCards.map(({ id, label, icon: Icon }, i) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              style={{ animationDelay: `${i * 45}ms` }}
              className="stagger-in snap-start shrink-0 min-w-[92px] sm:min-w-0 ivory-card rounded-[20px] px-2.5 py-3.5 min-h-[84px] flex flex-col items-center justify-center gap-1.5 hover:border-[#ffe599] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full bg-gradient-to-b from-[#0d2852] to-[#061630] border border-[#f3c861]/70 flex items-center justify-center shadow-[0_4px_10px_rgba(6,22,48,0.3)]">
                <Icon className="w-5 h-5 text-[#ffe394]" />
              </div>
              <span className="text-[12px] font-extrabold text-[#081c3a] leading-tight whitespace-nowrap">
                {label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Rotating Spotlight Banner with Live Countdown */}
      <section className="px-3.5 py-1.5">
        <div className="gold-card-glow gold-border-aura rounded-[24px] overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch">
          <div className="sm:col-span-5 relative h-[185px] sm:h-auto sm:min-h-[210px] overflow-hidden">
            <SafeImage
              key={activeSlide.id}
              src={activeSlide.image}
              alt={activeSlide.title}
              className="w-full h-full object-cover object-top transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#091f42] via-[#091f42]/28 to-transparent" />
            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#061630]/82 border border-[#f5cf6e]/75 text-[10px] font-bold tracking-[0.12em] text-[#ffe89e] backdrop-blur-sm">
              <Crown className="w-3 h-3 text-[#f5cf6e]" />
              {activeSlide.badge}
            </span>
          </div>

          <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-center bg-gradient-to-b sm:bg-gradient-to-r from-[#091f42] to-[#123466]">
            <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#fce597]">
              {activeSlide.eyebrow}
            </p>
            <h2
              className="gold-text text-[24px] sm:text-[28px] font-bold tracking-[0.04em] mt-0.5 leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {activeSlide.title}
            </h2>
            <p className="text-[12.5px] text-[#e8eef9] mt-1 leading-snug">
              {activeSlide.subtitle}
            </p>

            {/* Compact Live Countdown Strip */}
            <div className="mt-3 grid grid-cols-4 gap-1.5 max-w-[290px] tabular-nums">
              {[
                { val: days, label: 'DAYS' },
                { val: hours, label: 'HRS' },
                { val: mins, label: 'MIN' },
                { val: secs, label: 'SEC' },
              ].map((u) => (
                <div
                  key={u.label}
                  className="rounded-xl bg-[#061630]/90 border border-[#f3c861]/45 py-1.5 px-1 text-center"
                >
                  <div className="text-[15px] font-extrabold text-[#ffe99e] leading-none">
                    {String(u.val).padStart(2, '0')}
                  </div>
                  <div className="text-[8.5px] font-semibold text-[#c7d7f0] tracking-[0.12em] mt-0.5">
                    {u.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
              <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#fff1c9]">
                <MapPin className="w-3.5 h-3.5 text-[#f3c861] shrink-0" />
                <span>{activeSlide.location}</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(activeSlide.target)}
                className="w-full sm:w-auto gold-btn gold-shimmer-cta rounded-full px-5 py-2.5 min-h-[44px] text-[13px] font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer active:scale-95"
              >
                {activeSlide.ctaLabel}
              </button>
            </div>

            {/* Carousel Dots */}
            <div className="mt-3.5 flex items-center gap-2">
              {SPOTLIGHT_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Spotlight ${s.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx
                      ? 'w-7 gold-btn'
                      : 'w-2 bg-[#f3c861]/35 hover:bg-[#f3c861]/65'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trending Top 3 Live Leaderboard Preview */}
      <section className="px-3.5 pt-4 pb-2">
        <div className="flex items-center justify-between mb-2.5 px-0.5">
          <div className="flex items-center gap-2">
            <Flame className="w-4.5 h-4.5 text-[#f7cf6a]" />
            <h2
              className="gold-text text-[16px] sm:text-[18px] font-bold tracking-[0.05em]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Trending Top 3
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('results')}
            className="text-[11.5px] font-bold text-[#fce597] hover:text-white inline-flex items-center gap-0.5 min-h-[36px] px-2 cursor-pointer"
          >
            All Results
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          {topThree.map((p, idx) => {
            const share = totalVotes > 0 ? Math.round((p.votes / totalVotes) * 100) : 0;
            const rankLabels = ['1st', '2nd', '3rd'];
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectParticipant(p.id)}
                className={`w-full rounded-2xl p-2.5 flex items-center gap-3 text-left transition-all active:scale-[0.985] cursor-pointer ${
                  idx === 0 ? 'gold-card-glow' : 'gold-card hover:border-[#fff0ba]'
                }`}
              >
                <div className="relative shrink-0">
                  <SafeImage
                    src={p.image}
                    alt={p.name}
                    className={`w-12 h-12 rounded-full object-cover object-top ${
                      idx === 0
                        ? 'border-2 border-[#ffe799] shadow-[0_0_16px_rgba(243,200,97,0.55)]'
                        : 'border border-[#f5cf6e]/80'
                    }`}
                  />
                  <span
                    className={`absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full text-[9px] font-extrabold leading-none ${
                      idx === 0 ? 'gold-btn' : 'bg-[#0c264d] border border-[#f5cf6e] text-[#fce597]'
                    }`}
                  >
                    {rankLabels[idx]}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-bold text-white truncate font-serif">
                      {p.name}
                    </span>
                    <span className="text-[12px] font-extrabold text-[#ffe599] tabular-nums shrink-0">
                      {formatVotes(p.votes)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex-1 h-1.5 rounded-full bg-[#091c3a] overflow-hidden border border-[#f3c861]/30">
                      <div
                        className="h-full rounded-full gold-shimmer-bar transition-all duration-500"
                        style={{ width: `${Math.min(100, share * 2.5)}%` }}
                      />
                    </div>
                    <span className="text-[10.5px] font-semibold text-[#e7d4a2] tabular-nums shrink-0">
                      {share}%
                    </span>
                  </div>
                </div>

                <ChevronRight className="w-4 h-4 text-[#f5cf6e]/80 shrink-0" />
              </button>
            );
          })}
        </div>
      </section>

      {/* 5 Circular Glowing Shortcuts — Spacious Horizontal Swipe on Mobile */}
      <section className="px-3.5 pt-4 pb-2">
        <div className="flex sm:grid sm:grid-cols-5 gap-3 overflow-x-auto no-scrollbar pb-1">
          {roundShortcuts.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className="shrink-0 min-w-[74px] sm:min-w-0 flex flex-col items-center gap-2 group cursor-pointer active:scale-95 transition-transform"
            >
              <div className="w-[62px] h-[62px] sm:w-[68px] sm:h-[68px] rounded-full gold-card-glow flex items-center justify-center group-hover:scale-105 transition-transform">
                <Icon className="w-6 h-6 text-[#ffe7a1] drop-shadow-[0_0_8px_rgba(243,200,97,0.45)]" />
              </div>
              <span className="text-[12px] font-semibold text-[#fff4d4] whitespace-nowrap">
                {label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Participant Pass Card — ONLY shows Certificate link when logged-in; guests see Login/Register CTA */}
      <section className="px-3.5 pt-3 pb-1">
        {ownParticipant ? (
          <button
            type="button"
            onClick={() => onNavigate('certificate')}
            className="w-full gold-card rounded-2xl p-3.5 flex items-center gap-3 text-left hover:border-[#fff0ba] active:scale-[0.985] transition-all cursor-pointer"
          >
            <div className="w-11 h-11 rounded-xl gold-btn flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[#071936]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13.5px] font-bold text-[#fff4d4] truncate">
                My Certificate ({ownParticipant.name})
              </div>
              <div className="text-[11.5px] text-[#c7d7f0] truncate">
                {ownParticipant.certificateIssued
                  ? 'Issued! Tap to view, verify & download your certificate'
                  : 'Pending Admin verification — tap to check status'}
              </div>
            </div>
            <ChevronRight className="w-4.5 h-4.5 text-[#f5cf6e] shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('register')}
            className="w-full gold-card rounded-2xl p-3.5 flex items-center gap-3 text-left hover:border-[#fff0ba] active:scale-[0.985] transition-all cursor-pointer"
          >
            <div className="w-11 h-11 rounded-xl gold-btn flex items-center justify-center shrink-0">
              <CalendarDays className="w-5 h-5 text-[#071936]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13.5px] font-bold text-[#fff4d4] truncate">
                Join COUTURE D&apos;OR 2026
              </div>
              <div className="text-[11.5px] text-[#c7d7f0] truncate">
                Register now to get your official participant pass &amp; certificate
              </div>
            </div>
            <ChevronRight className="w-4.5 h-4.5 text-[#f5cf6e] shrink-0" />
          </button>
        )}
      </section>

      <TaglineBar />

      <BottomNav active="home" onNavigate={onNavigate} />
    </div>
  );
}
