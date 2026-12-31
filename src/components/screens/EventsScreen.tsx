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
        compactBrand={true}
        unreadCount={unreadCount}
        onMenu={onOpenMenu}
        onBack={() => {}}
        onOpenNotifications={onOpenNotifications}
      />

      {/* Full-Width 16:9 Cinematic Hero Thumbnail */}
      <section className="px-3.5 pt-2.5 pb-3">
        <div className="relative w-full aspect-[16/9] min-h-[186px] rounded-[22px] overflow-hidden border border-[#f5cf6e]/45 shadow-[0_10px_28px_rgba(2,10,26,0.55)] bg-[#061630]">
          <SafeImage
            src="/assets/extracted/hero-queen-events.jpg"
            alt="Couture D'Or Events Queen"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061630]/30 via-[#061630]/65 to-[#061630]/95" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061630]/85 via-transparent to-transparent" />
          <div className="absolute inset-0 flex flex-col items-end justify-center px-5 text-right">
            <h1 className="gold-text-script text-[52px] sm:text-[66px] leading-[1.12] py-1 pr-2">
              Events
            </h1>
            <p className="text-[13px] sm:text-[15.5px] italic text-[#fff4d6] font-serif max-w-[210px] sm:max-w-xs leading-snug">
              Be a Part of Our Prestigious Events
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Event Pill */}
      <div className="px-4 mb-3 flex justify-center">
        <div className="gold-card-glow rounded-full px-6 py-2 inline-flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-[#f5cf6e]" />
          <span className="gold-text text-[17px] font-bold font-serif">Upcoming Event</span>
        </div>
      </div>

      {/* Main Event Showcase Card — Stacked on Mobile, Split on Tablet+ */}
      <section className="px-3.5 flex-1">
        <div className="gold-card-glow rounded-[26px] overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
            <div className="sm:col-span-6 relative h-[210px] sm:h-auto sm:min-h-[240px]">
              <SafeImage
                src="/assets/extracted/events-runway.jpg"
                alt="Couture D'Or Runway Show"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#091f42] via-transparent to-transparent" />
            </div>

            <div className="sm:col-span-6 p-5 flex flex-col justify-center items-center text-center bg-gradient-to-b sm:bg-gradient-to-br from-[#091f42] to-[#123466]">
              <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#fce597]">
                INTERNATIONAL FASHION EVENT
              </p>
              <h2
                className="gold-text text-[26px] sm:text-[28px] font-bold tracking-[0.04em] mt-1 leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                COUTURE D&apos;OR
              </h2>

              <div className="mt-3 gold-btn rounded-full px-4 py-1.5 inline-flex items-center gap-1.5 text-[12px] font-extrabold whitespace-nowrap tabular-nums">
                <CalendarDays className="w-4 h-4 shrink-0" />
                25–26 APRIL 2026
              </div>

              <p className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#fff1c9]">
                <MapPin className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                NEW DELHI, INDIA
              </p>

              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="mt-4 w-full sm:w-auto gold-outline-btn rounded-full px-7 py-3 min-h-[46px] text-[13.5px] font-bold whitespace-nowrap cursor-pointer active:scale-95"
              >
                Register Now →
              </button>
            </div>
          </div>

          {/* Live Countdown Strip */}
          <div className="border-t border-[#f3c861]/55 bg-gradient-to-b from-[#0f2c5c] to-[#061630] px-3 py-4">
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

        {/* Schedule Highlights */}
        <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="gold-card rounded-2xl p-4">
            <p className="text-[11.5px] font-bold text-[#f5cf6e]">Day 1 · 25 April</p>
            <p className="text-[14px] font-semibold text-white mt-0.5">Opening &amp; Designer Showcase</p>
            <p className="text-[12px] text-[#dfd0ab] mt-0.5">Red Carpet 5:00 PM · Grand Hall</p>
          </div>
          <div className="gold-card rounded-2xl p-4">
            <p className="text-[11.5px] font-bold text-[#f5cf6e]">Day 2 · 26 April</p>
            <p className="text-[14px] font-semibold text-white mt-0.5">Grand Finale &amp; Crowning</p>
            <p className="text-[12px] text-[#dfd0ab] mt-0.5">Awards Night 6:30 PM · Main Stage</p>
          </div>
        </div>
      </section>

      <TaglineBar />
      <BottomNav active="events" variant="media" onNavigate={onNavigate} />
    </div>
  );
}
