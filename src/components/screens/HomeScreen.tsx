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
        compactBrand={false}
        unreadCount={unreadCount}
        onMenu={onOpenMenu}
        onBack={() => {}}
        onOpenNotifications={onOpenNotifications}
      />

      {/* Hero Section */}
      <section className="relative px-4 pt-3 pb-4 overflow-hidden">
        {/* Background Queen & Golden Trophy */}
        <div className="relative grid grid-cols-12 items-center min-h-[250px] sm:min-h-[275px]">
          <div className="col-span-6 relative z-10 pr-1">
            <p className="gold-text-script text-[36px] sm:text-[42px] leading-[0.85] -mb-1">
              Welcome to
            </p>
            <h1
              className="gold-text text-[30px] sm:text-[38px] font-bold leading-[0.98] tracking-[0.04em]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              COUTURE
              <br />
              D&apos;OR
            </h1>
            <div className="flex items-center gap-1.5 my-2 max-w-[170px]">
              <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#f3c861]" />
              <div className="w-2 h-2 rotate-45 bg-[#fff2c2] border border-[#c88d24]" />
              <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#f3c861]" />
            </div>
            <p className="text-[16px] sm:text-[18px] italic text-[#fff4d6] leading-snug font-serif">
              Where Fashion
              <br />
              Meets Excellence
            </p>
            <button
              type="button"
              onClick={() => onNavigate('participants')}
              className="mt-4 gold-outline-btn rounded-full px-5 py-2.5 text-[13px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              Explore More
              <ChevronRight className="w-4 h-4 text-[#f5cf6e]" />
            </button>
          </div>

          <div className="col-span-6 relative h-[255px] sm:h-[290px] flex items-end justify-end">
            <SafeImage
              src="/assets/extracted/hero-queen-home.jpg"
              alt="Couture D'Or Royal Queen"
              className="h-full w-auto max-w-[115%] object-cover object-top rounded-bl-3xl mask-fade-edges"
            />
            <SafeImage
              src="/assets/extracted/hero-trophy-home.jpg"
              alt="Couture D'Or Golden Trophy"
              className="hidden sm:block absolute -right-2 bottom-0 h-[82%] w-auto object-contain mask-fade-edges drop-shadow-[0_0_25px_rgba(243,200,97,0.45)]"
            />
          </div>
        </div>
      </section>

      {/* Primary 5 Gold Action Cards */}
      <section className="px-3 pb-3">
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
          {primaryCards.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className="gold-card rounded-[16px] px-1 py-3 flex flex-col items-center justify-center gap-1.5 hover:border-[#fff0ba] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <div className="w-8 h-8 flex items-center justify-center">
                <Icon className="w-6 h-6 text-[#f9d87b] drop-shadow-[0_0_8px_rgba(243,200,97,0.5)]" />
              </div>
              <span className="text-[10.5px] sm:text-[12px] font-semibold text-[#fff5da] leading-tight truncate max-w-full">
                {label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Event Banner */}
      <section className="px-3 py-1.5">
        <div className="gold-card-glow rounded-[22px] overflow-hidden grid grid-cols-12 items-stretch relative">
          <div className="col-span-5 relative min-h-[145px]">
            <SafeImage
              src="/assets/extracted/home-event-banner.jpg"
              alt="International Fashion Event Models"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0d0904]" />
          </div>

          <div className="col-span-7 p-3.5 sm:p-5 flex flex-col justify-center bg-gradient-to-r from-[#0d0904]/95 to-[#1a1105]/90 relative">
            <p className="text-[9.5px] sm:text-[11px] font-semibold tracking-[0.16em] text-[#fce597] leading-tight">
              INTERNATIONAL FASHION EVENT
            </p>
            <h2
              className="gold-text text-[20px] sm:text-[26px] font-bold tracking-[0.04em] mt-0.5 leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              COUTURE D&apos;OR
            </h2>

            <div className="mt-2 inline-flex items-center gap-1.5 gold-btn rounded-full px-3 py-1 text-[10.5px] sm:text-[12px] font-bold w-fit tabular-nums">
              <CalendarDays className="w-3.5 h-3.5 shrink-0" />
              25–26 APRIL 2026
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
              <span className="inline-flex items-center gap-1 text-[10.5px] sm:text-[12px] font-semibold text-[#fff1c9]">
                <MapPin className="w-3.5 h-3.5 text-[#f3c861] shrink-0" />
                NEW DELHI, INDIA
              </span>
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="gold-outline-btn rounded-full px-3.5 py-1.5 text-[11px] sm:text-[12px] font-semibold whitespace-nowrap cursor-pointer"
              >
                Register Now →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Circular Glowing Shortcuts */}
      <section className="px-3 pt-4 pb-2">
        <div className="grid grid-cols-5 gap-2 text-center">
          {roundShortcuts.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className="flex flex-col items-center gap-1.5 group cursor-pointer"
            >
              <div className="w-[54px] h-[54px] sm:w-[64px] sm:h-[64px] rounded-full gold-card-glow flex items-center justify-center group-hover:scale-105 group-hover:shadow-[0_0_24px_rgba(243,200,97,0.65)] transition-all">
                <Icon className="w-6 h-6 text-[#ffe7a1]" />
              </div>
              <span className="text-[11px] sm:text-[12px] font-semibold text-[#fff4d4] whitespace-nowrap">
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
