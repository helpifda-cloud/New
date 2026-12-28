import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Headphones,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { FAQ_ITEMS, type ScreenId } from '../../data/coutureData';
import { BottomNav, SafeImage, ScreenHeader } from '../CoutureChrome';

interface SupportScreenProps {
  unreadCount: number;
  onOpenMenu: () => void;
  onOpenChat: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
  onToast: (msg: string) => void;
}

export function SupportScreen({
  unreadCount,
  onOpenMenu,
  onOpenChat,
  onNavigate,
  onOpenNotifications,
  onToast,
}: SupportScreenProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const contactItems = [
    {
      label: 'Email Us',
      value: 'info@couturedor.com',
      href: 'mailto:info@couturedor.com',
      icon: Mail,
      onClick: () => {
        navigator.clipboard?.writeText('info@couturedor.com').catch(() => {});
        onToast('Opening Email: info@couturedor.com');
      },
      green: false,
    },
    {
      label: 'Call Us',
      value: '+91 7088612003',
      href: 'tel:+917088612003',
      icon: Phone,
      onClick: () => {
        navigator.clipboard?.writeText('+91 7088612003').catch(() => {});
        onToast('Calling +91 7088612003...');
      },
      green: false,
    },
    {
      label: 'WhatsApp',
      value: '+91 7088612003',
      href: 'https://wa.me/917088612003',
      icon: MessageCircle,
      onClick: () => {
        onToast('Opening WhatsApp support...');
      },
      green: true,
    },
    {
      label: 'Our Address',
      value: 'New Delhi, India',
      href: undefined,
      icon: MapPin,
      onClick: () => onToast("Couture D'Or Venue: New Delhi, India"),
      green: false,
    },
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

      {/* Support Hero */}
      <div className="px-4 pt-1 pb-2 flex items-center justify-between gap-2">
        <div className="flex-1 text-center sm:text-left">
          <div className="inline-flex items-center gap-2.5">
            <Headphones className="w-10 h-10 text-[#f7cf6a]" />
            <h1 className="gold-text-script text-[52px] sm:text-[60px] leading-[1.15] py-1 pr-2">Support</h1>
          </div>
          <p className="text-[13.5px] italic text-[#fff2cc] font-serif">
            We&apos;re Here to Help You
          </p>
        </div>
        <SafeImage
          src="/assets/extracted/hero-queen-support.jpg"
          alt="Couture D'Or Support Desk"
          className="hidden sm:block w-28 h-32 object-cover object-top rounded-2xl mask-fade-edges shrink-0"
        />
      </div>

      {/* 2x2 Contact Cards */}
      <section className="px-3.5 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {contactItems.map(({ label, value, href, icon: Icon, onClick, green }) => {
          const inner = (
            <>
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                  green
                    ? 'bg-[#25d366]/20 border border-[#25d366] text-[#45e880]'
                    : 'bg-[#f3c861]/15 border border-[#f5cf6e]/70 text-[#fce597]'
                }`}
              >
                <Icon className="w-5.5 h-5.5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-bold text-white leading-tight">{label}</div>
                <div className="text-[12.5px] text-[#f4e0ae] truncate tabular-nums mt-0.5">{value}</div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#f5cf6e] shrink-0" />
            </>
          );
          if (href) {
            return (
              <a
                key={label}
                href={href}
                target={href.startsWith('https://') ? '_blank' : undefined}
                rel={href.startsWith('https://') ? 'noopener noreferrer' : undefined}
                onClick={onClick}
                className="gold-card rounded-[20px] px-4 py-3.5 min-h-[64px] flex items-center gap-3 hover:border-[#fff0ba] active:scale-[0.98] transition-all text-left"
              >
                {inner}
              </a>
            );
          }
          return (
            <button
              key={label}
              type="button"
              onClick={onClick}
              className="gold-card rounded-[20px] px-4 py-3.5 min-h-[64px] flex items-center gap-3 hover:border-[#fff0ba] active:scale-[0.98] transition-all cursor-pointer text-left"
            >
              {inner}
            </button>
          );
        })}
      </section>

      {/* Frequently Asked Questions Accordion */}
      <section className="px-3 pt-4 flex-1">
        <div className="gold-card-glow rounded-[22px] overflow-hidden">
          <div className="gold-btn px-4 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-bold text-[14.5px]">
              <HelpCircle className="w-5 h-5" />
              <span>Frequently Asked Questions</span>
            </div>
            <button
              type="button"
              onClick={() => setOpenFaqId(openFaqId ? null : FAQ_ITEMS[0].id)}
              className="text-[12px] font-extrabold whitespace-nowrap cursor-pointer"
            >
              View All →
            </button>
          </div>

          <div className="divide-y divide-[#f3c861]/30">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#f3c861]/8 transition-colors cursor-pointer"
                  >
                    <span className="text-[13.5px] font-semibold text-[#fff5da]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4.5 h-4.5 text-[#f5cf6e] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-3.5 text-[12.5px] text-[#e7d4a2] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Chat Banner */}
        <div className="mt-3 gold-card-glow rounded-[22px] px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-[#f3c861]/15 border border-[#f5cf6e] flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6 text-[#ffe79c]" />
            </div>
            <div className="min-w-0">
              <h3 className="text-[17px] font-bold text-white font-serif leading-tight">
                Live Chat
              </h3>
              <p className="text-[11.5px] text-[#e7d4a2] truncate">
                Chat with our support team
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenChat}
            className="gold-btn rounded-full px-5 py-2.5 text-[12.5px] font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            Start Chat
          </button>
        </div>

        <p className="text-center text-[13px] italic text-[#fff2cc] font-serif py-3">
          — Together for a More Stylish Tomorrow —
        </p>
      </section>

      <BottomNav active="support" variant="media" onNavigate={onNavigate} />
    </div>
  );
}
