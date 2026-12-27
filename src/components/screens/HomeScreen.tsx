import React from 'react';
import {
  Award,
  CalendarDays,
  ChevronRight,
  Handshake,
  Headphones,
  Image as ImageIcon,
  MapPin,
  Play,
  Scale,
  Star,
  Trophy,
  Users,
  Vote,
} from 'lucide-react';
import type { ScreenId } from '../../data/coutureData';
import { BottomNav, SafeImage, ScreenHeader, TaglineBar } from '../CoutureChrome';

interface HomeScreenProps {
  unreadCount: number;
  onNavigate: (screen: ScreenId) => void;
  onOpenMenu: () => void;
  onOpenNotifications: () => void;
}

export function HomeScreen({ unreadCount, onNavigate, onOpenMenu, onOpenNotifications }: HomeScreenProps) {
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
      />

      {/* Responsive Full-Bleed Hero Section */}
      <section className="relative px-4 pt-5 pb-6 overflow-hidden min-h-[250px] sm:min-h-[290px] flex items-center">
        {/* Background Queen image positioned gracefully on right */}
        <div className="absolute inset-y-0 right-0 w-[62%] sm:w-[54%] pointer-events-none">
          <SafeImage
            src="/assets/extracted/hero-queen-home.jpg"
            alt="Couture D'Or Royal Queen"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050402] via-[#050402]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050402] via-transparent to-[#050402]/40" />
        </div>

        <SafeImage
          src="/assets/extracted/hero-trophy-home.jpg"
          alt="Couture D'Or Golden Trophy"
          className="hidden sm:block absolute right-3 bottom-0 h-[86%] w-auto object-contain mask-fade-edges pointer-events-none drop-shadow-[0_0_25px_rgba(243,200,97,0.45)]"
        />

        <div className="relative z-10 max-w-[66%] sm:max-w-[54%]">
          <p className="gold-text-script text-[36px] sm:text-[44px] leading-[0.85] -mb-1">
            Welcome to
          </p>
          <h1
            className="gold-text text-[32px] sm:text-[40px] font-bold leading-[0.98] tracking-[0.04em]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            COUTURE
            <br />
            D&apos;OR
          </h1>
          <div className="flex items-center gap-1.5 my-2.5 max-w-[165px]">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#f3c861]" />
            <div className="w-2 h-2 rotate-45 bg-[#fff2c2] border border-[#c88d24]" />
            <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#f3c861]" />
          </div>
          <p className="text-[15px] sm:text-[18px] italic text-[#fff4d6] leading-snug font-serif">
            Where Fashion Meets Excellence
          </p>
          <button
            type="button"
            onClick={() => onNavigate('participants')}
            className="mt-4 gold-btn rounded-full px-5 py-2.5 min-h-[44px] text-[13px] font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer active:scale-95"
          >
            Explore More
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Primary Action Cards — Swipeable on mobile so zero text truncates */}
      <section className="px-3.5 pb-3.5">
        <div className="flex sm:grid sm:grid-cols-5 gap-2.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1">
          {primaryCards.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className="snap-start shrink-0 min-w-[92px] sm:min-w-0 gold-card rounded-[18px] px-2.5 py-3.5 min-h-[78px] flex flex-col items-center justify-center gap-1.5 hover:border-[#fff0ba] active:scale-95 transition-all cursor-pointer"
            >
              <Icon className="w-6 h-6 text-[#f9d87b] drop-shadow-[0_0_8px_rgba(243,200,97,0.5)]" />
              <span className="text-[12px] font-semibold text-[#fff5da] leading-tight whitespace-nowrap">
                {label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Event Banner — Clean Stacked on Mobile, Split on Tablet/Desktop */}
      <section className="px-3.5 py-1.5">
        <div className="gold-card-glow rounded-[24px] overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch">
          <div className="sm:col-span-5 relative h-[180px] sm:h-auto sm:min-h-[175px]">
            <SafeImage
              src="/assets/extracted/home-event-banner.jpg"
              alt="International Fashion Event Models"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#0d0904] via-transparent to-transparent" />
          </div>

          <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-center bg-gradient-to-b sm:bg-gradient-to-r from-[#0d0904] to-[#1a1105]">
            <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#fce597]">
              INTERNATIONAL FASHION EVENT
            </p>
            <h2
              className="gold-text text-[24px] sm:text-[28px] font-bold tracking-[0.04em] mt-0.5 leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              COUTURE D&apos;OR
            </h2>

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 gold-btn rounded-full px-3.5 py-1 text-[11.5px] font-bold tabular-nums">
                <CalendarDays className="w-3.5 h-3.5 shrink-0" />
                25–26 APRIL 2026
              </span>
              <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#fff1c9]">
                <MapPin className="w-3.5 h-3.5 text-[#f3c861] shrink-0" />
                NEW DELHI, INDIA
              </span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="mt-4 w-full sm:w-fit gold-outline-btn rounded-full px-6 py-3 min-h-[46px] text-[13.5px] font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer active:scale-95"
            >
              Register Now →
            </button>
          </div>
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
              <div className="w-[60px] h-[60px] sm:w-[66px] sm:h-[66px] rounded-full gold-card-glow flex items-center justify-center group-hover:scale-105 transition-transform">
                <Icon className="w-6 h-6 text-[#ffe7a1]" />
              </div>
              <span className="text-[12px] font-semibold text-[#fff4d4] whitespace-nowrap">
                {label}
              </span>
            </button>
          ))}
        </div>
      </section>

      <TaglineBar />

      <BottomNav active="home" onNavigate={onNavigate} />
    </div>
  );
}
