import React, { useEffect, useState } from 'react';
import { CalendarDays, Clock, MapPin, Timer } from 'lucide-react';
import type { ScreenId } from '../../data/coutureData';
import { BottomNav, SafeImage, ScreenHeader, TaglineBar } from '../CoutureChrome';

interface EventsScreenProps {
  unreadCount: number;
  onOpenMenu: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
}

export function EventsScreen({ unreadCount, onOpenMenu, onNavigate, onOpenNotifications }: EventsScreenProps) {
  // Live countdown starting at 118 Days, 22 Hours, 45 Minutes, 30 Seconds (exact match to WA0024!)
  const [secondsLeft, setSecondsLeft] = useState(118 * 86400 + 22 * 3600 + 45 * 60 + 30);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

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
      <section className="relative px-4 pt-1 pb-2 grid grid-cols-12 items-center">
        <div className="col-span-5 relative -ml-2">
          <SafeImage
            src="/assets/extracted/hero-queen-events.jpg"
            alt="Couture D'Or Events Queen"
            className="w-full h-[215px] sm:h-[250px] object-cover object-top mask-fade-edges"
          />
        </div>
        <div className="col-span-7 text-center pl-1">
          <h1 className="gold-text-script text-[54px] sm:text-[66px] leading-[0.88]">Events</h1>
          <p className="text-[14px] sm:text-[15.5px] italic text-[#fff4d6] font-serif mt-2">
            Be a Part of Our Prestigious Events
          </p>
        </div>
      </section>

      {/* Upcoming Event Pill */}
      <div className="px-4 -mt-3 mb-3 flex justify-center relative z-10">
        <div className="gold-card-glow rounded-full px-7 py-2 inline-flex items-center gap-2.5">
          <CalendarDays className="w-5 h-5 text-[#f5cf6e]" />
          <span className="gold-text text-[18px] font-bold font-serif">Upcoming Event</span>
        </div>
      </div>

      {/* Main Event Showcase Card */}
      <section className="px-3 flex-1">
        <div className="gold-card-glow rounded-[26px] overflow-hidden">
          <div className="grid grid-cols-12 items-stretch">
            <div className="col-span-6 relative min-h-[210px]">
              <SafeImage
                src="/assets/extracted/events-runway.jpg"
                alt="Couture D'Or Runway Show"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-r from-transparent to-[#0d0904]" />
            </div>

            <div className="col-span-6 p-3.5 sm:p-5 flex flex-col justify-center items-center text-center bg-gradient-to-br from-[#0e0a05] to-[#1a1207]">
              <p className="text-[9.5px] sm:text-[11px] font-semibold tracking-[0.14em] text-[#fce597]">
                INTERNATIONAL FASHION EVENT
              </p>
              <h2
                className="gold-text text-[21px] sm:text-[26px] font-bold tracking-[0.04em] mt-1 leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                COUTURE D&apos;OR
              </h2>

              <div className="mt-3 gold-btn rounded-full px-3.5 py-1.5 inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] font-extrabold whitespace-nowrap tabular-nums">
                <CalendarDays className="w-3.5 h-3.5 shrink-0" />
                25–26 APRIL 2026
              </div>

              <p className="mt-2.5 inline-flex items-center gap-1 text-[11.5px] sm:text-[12.5px] font-semibold text-[#fff1c9]">
                <MapPin className="w-3.5 h-3.5 text-[#f5cf6e] shrink-0" />
                NEW DELHI, INDIA
              </p>

              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="mt-3.5 gold-outline-btn rounded-full px-5 py-2 text-[12.5px] font-bold whitespace-nowrap cursor-pointer"
              >
                Register Now →
              </button>
            </div>
          </div>

          {/* Live Countdown Strip */}
          <div className="border-t border-[#f3c861]/60 bg-gradient-to-b from-[#171107] to-[#0a0703] px-3 py-4">
            <div className="grid grid-cols-4 divide-x divide-[#f3c861]/40 text-center tabular-nums">
              {[
                { val: days, label: 'Days', icon: CalendarDays },
                { val: hours, label: 'Hours', icon: Clock },
                { val: minutes, label: 'Minutes', icon: Timer },
                { val: seconds, label: 'Seconds', icon: Timer },
              ].map(({ val, label, icon: Icon }) => (
                <div key={label} className="px-1">
                  <Icon className="w-5 h-5 text-[#f7cf6a] mx-auto mb-1" />
                  <div className="text-[22px] sm:text-[26px] font-bold text-[#ffe599] leading-none">
                    {String(val).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] text-[#f2dfb0] mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Schedule Highlights */}
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="gold-card rounded-2xl p-3">
            <p className="text-[11px] font-bold text-[#f5cf6e]">Day 1 · 25 April</p>
            <p className="text-[13px] font-semibold text-white mt-0.5">Opening &amp; Designer Showcase</p>
            <p className="text-[11px] text-[#dfd0ab] mt-0.5">Red Carpet 5:00 PM · Grand Hall</p>
          </div>
          <div className="gold-card rounded-2xl p-3">
            <p className="text-[11px] font-bold text-[#f5cf6e]">Day 2 · 26 April</p>
            <p className="text-[13px] font-semibold text-white mt-0.5">Grand Finale &amp; Crowning</p>
            <p className="text-[11px] text-[#dfd0ab] mt-0.5">Awards Night 6:30 PM · Main Stage</p>
          </div>
        </div>
      </section>

      <TaglineBar />
      <BottomNav active="events" variant="media" onNavigate={onNavigate} />
    </div>
  );
}
