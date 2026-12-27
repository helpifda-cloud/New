import React, { useState } from 'react';
import { Award, Check, Download, MapPin, Printer, Share2, Star } from 'lucide-react';
import type { ScreenId } from '../../data/coutureData';
import {
  BottomNav,
  CrownMark,
  LaurelSide,
  QrCodeSvg,
  SafeImage,
  ScreenHeader,
} from '../CoutureChrome';

interface CertificateScreenProps {
  defaultName: string;
  defaultCategory: string;
  defaultCertId: string;
  unreadCount: number;
  onOpenMenu: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
  onToast: (msg: string) => void;
}

export function CertificateScreen({
  defaultName,
  defaultCategory,
  defaultCertId,
  unreadCount,
  onOpenMenu,
  onNavigate,
  onOpenNotifications,
  onToast,
}: CertificateScreenProps) {
  const [name, setName] = useState(defaultName);
  const [category, setCategory] = useState(defaultCategory);
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    const shareText = `Official COUTURE D'OR Certificate of Participation for ${name} (${category}) — ID: ${defaultCertId}`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      onToast('Certificate link details copied to clipboard!');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast(`Certificate ID: ${defaultCertId}`);
    }
  };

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

      <div className="text-center px-4 pt-2 pb-3">
        <div className="inline-flex items-center gap-2">
          <Award className="w-7 h-7 text-[#f5cf6e]" />
          <h1
            className="gold-text text-[26px] sm:text-[32px] font-bold tracking-[0.05em]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Certificate
          </h1>
        </div>
        <p className="text-[12.5px] italic text-[#f5e3b3] font-serif">
          Preview, personalize &amp; print your official Couture D&apos;Or certificate
        </p>
      </div>

      {/* Fully Responsive Certificate (Zero horizontal clipping on phones!) */}
      <div className="px-3.5 pb-4">
        <div
          id="printable-certificate"
          className="cert-parchment relative w-full rounded-[20px] border-[3px] border-[#e6b34b] shadow-[0_0_32px_rgba(243,200,97,0.32)] overflow-hidden p-4 sm:p-5 text-[#1b1205]"
        >
          <div className="pointer-events-none absolute inset-1.5 border border-[#c8932c]/70 rounded-[14px]" />

          <div className="relative z-10 flex flex-col sm:grid sm:grid-cols-12 gap-4 sm:gap-3 items-center sm:items-stretch">
            {/* Brand + Title (shown first on mobile) */}
            <div className="sm:hidden text-center w-full pt-1">
              <CrownMark className="w-12 h-6 mx-auto -mb-0.5" />
              <h2
                className="text-[22px] font-extrabold tracking-[0.06em] text-[#b47c18] leading-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                COUTURE D&apos;OR
              </h2>
              <p className="text-[8.5px] font-bold tracking-[0.24em] text-[#5c4316] mt-1">
                FASHION · TALENT · EXCELLENCE
              </p>
              <div className="mt-2.5 gold-btn rounded-md px-5 py-1.5 shadow-md inline-block">
                <div
                  className="text-[15px] font-extrabold tracking-[0.06em] leading-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  CERTIFICATE
                </div>
                <div className="text-[8.5px] font-bold tracking-[0.18em] mt-0.5">
                  ★ OF PARTICIPATION ★
                </div>
              </div>
            </div>

            {/* Portrait Column */}
            <div className="sm:col-span-4 flex flex-col items-center justify-between">
              <p className="hidden sm:block gold-text-script text-[20px] leading-none self-start -mt-1">
                Dream · Design · Shine
              </p>

              <div className="relative w-[132px] sm:w-full sm:max-w-[175px]">
                <div className="p-[3px] rounded-xl bg-gradient-to-b from-[#fff2be] via-[#e2aa3d] to-[#9b6a15] shadow-lg">
                  <SafeImage
                    src="/assets/extracted/cert-portrait.jpg"
                    alt={name}
                    className="w-full aspect-[3/3.6] sm:aspect-[3/3.9] object-cover object-top rounded-lg"
                  />
                </div>
                <div className="gold-btn rounded-full px-3 py-1 text-center -mt-3.5 mx-auto w-[92%] relative z-10 shadow-md">
                  <div className="font-serif italic font-bold text-[13px] sm:text-[15px] leading-tight">
                    Participant
                  </div>
                  <div className="flex items-center justify-center gap-0.5 text-[#160e02]">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="w-2.5 h-2.5 fill-[#160e02]" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 sm:self-start gold-card rounded-full px-3 py-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#fff1ca]">
                <MapPin className="w-3 h-3 text-[#f5cf6e]" />
                New Delhi, India
              </div>
            </div>

            {/* Center Certificate Copy */}
            <div className="sm:col-span-6 flex flex-col items-center text-center justify-between w-full">
              <div className="hidden sm:block">
                <CrownMark className="w-12 h-6 mx-auto -mb-0.5" />
                <h2
                  className="text-[26px] font-extrabold tracking-[0.06em] text-[#b47c18] leading-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  COUTURE D&apos;OR
                </h2>
                <p className="text-[8.5px] font-bold tracking-[0.26em] text-[#5c4316] mt-1">
                  FASHION · TALENT · EXCELLENCE
                </p>
                <div className="mt-2.5 gold-btn rounded-md px-5 py-1.5 shadow-md">
                  <div
                    className="text-[18px] font-extrabold tracking-[0.06em] leading-none"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    CERTIFICATE
                  </div>
                  <div className="text-[8.5px] font-bold tracking-[0.2em] mt-0.5">
                    ★ OF PARTICIPATION ★
                  </div>
                </div>
              </div>

              <div className="my-1 sm:my-2">
                <p className="text-[12px] sm:text-[11px] italic font-serif text-[#4d3914]">
                  This is to certify that
                </p>
                <p
                  className="text-[36px] sm:text-[42px] leading-[1.08] text-[#140d04] mt-0.5 break-words"
                  style={{ fontFamily: 'var(--font-script)' }}
                >
                  {name || 'Participant Name'}
                </p>
                <div className="h-[1.5px] w-44 mx-auto bg-gradient-to-r from-transparent via-[#c8932c] to-transparent my-1.5" />
                <p className="text-[11.5px] sm:text-[10.5px] leading-snug text-[#2f220b] max-w-[270px] mx-auto font-medium">
                  has successfully participated in the{' '}
                  <strong className="text-[#9a6710]">COUTURE D&apos;OR Fashion Event</strong> as a
                </p>
                <div className="mt-2 inline-flex items-center gap-2">
                  <LaurelSide className="w-4 h-7" />
                  <span className="bg-[#140e06] border border-[#e2aa3d] text-[#ffe599] font-serif italic font-bold text-[14px] px-6 py-0.5 rounded-md">
                    {category}
                  </span>
                  <LaurelSide flip className="w-4 h-7" />
                </div>
                <p className="text-[10.5px] italic text-[#3c2b0e] mt-1.5 max-w-[260px] mx-auto">
                  and has showcased exceptional talent, creativity and passion for fashion.
                </p>
              </div>

              {/* Signatures & Seal */}
              <div className="w-full grid grid-cols-3 items-end gap-2 mt-2">
                <div className="text-center">
                  <p className="text-[18px] leading-none text-[#1f1608]" style={{ fontFamily: 'var(--font-script)' }}>
                    Mehta
                  </p>
                  <div className="h-[1px] bg-[#3b2b10] mt-0.5 mb-0.5" />
                  <div className="text-[9px] font-bold text-[#1d1407]">Organizer</div>
                  <div className="text-[7.5px] text-[#56411d]">COUTURE D&apos;OR</div>
                </div>

                <div className="flex justify-center">
                  <SafeImage
                    src="/assets/extracted/cert-seal.jpg"
                    alt="Official Gold Seal"
                    className="w-13 h-13 sm:w-14 sm:h-14 object-contain rounded-full shadow-md"
                  />
                </div>

                <div className="text-center">
                  <p className="text-[18px] leading-none text-[#1f1608]" style={{ fontFamily: 'var(--font-script)' }}>
                    A. Arora
                  </p>
                  <div className="h-[1px] bg-[#3b2b10] mt-0.5 mb-0.5" />
                  <div className="text-[9px] font-bold text-[#1d1407]">Event Director</div>
                  <div className="text-[7.5px] text-[#56411d]">COUTURE D&apos;OR</div>
                </div>
              </div>
            </div>

            {/* Right Statue & QR Column */}
            <div className="sm:col-span-2 flex sm:flex-col items-center justify-center sm:justify-between gap-3 pt-1 sm:pt-0">
              <SafeImage
                src="/assets/extracted/cert-statue.jpg"
                alt="Golden Couture Statue"
                className="hidden sm:block w-full max-h-[195px] object-contain"
              />
              <div className="flex items-center sm:flex-col gap-2 sm:gap-0">
                <QrCodeSvg value={defaultCertId} className="w-16 h-16 shadow-sm border border-[#c8932c]/40" />
                <div className="text-left sm:text-center">
                  <div className="text-[9px] sm:text-[7.5px] font-bold text-[#2b1e0a] sm:mt-1 whitespace-nowrap">
                    Certificate ID
                  </div>
                  <div className="text-[11px] sm:text-[8.5px] font-extrabold text-[#140d04] tabular-nums whitespace-nowrap">
                    {defaultCertId}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Personalization Controls */}
      <div className="px-3.5 pb-4 flex-1">
        <div className="gold-card rounded-2xl p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-[12px] font-bold text-[#fce597]">Participant Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-xl bg-[#0c0803] border border-[#f3c861]/50 px-3.5 py-2.5 text-white focus:outline-none focus:border-[#fff0ba]"
              />
            </label>
            <label className="block">
              <span className="text-[12px] font-bold text-[#fce597]">Category Role</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full rounded-xl bg-[#0c0803] border border-[#f3c861]/50 px-3.5 py-2.5 text-white focus:outline-none focus:border-[#fff0ba] cursor-pointer"
              >
                {['Model', 'Fashion Designer', 'Fashion', 'Talent', 'Winner'].map((c) => (
                  <option key={c} value={c} className="bg-[#120d06]">
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="gold-btn rounded-full py-2.5 min-h-[44px] px-2 text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Download className="w-4 h-4 shrink-0" />
              Save PDF
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="gold-outline-btn rounded-full py-2.5 min-h-[44px] px-2 text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Printer className="w-4 h-4 text-[#f5cf6e] shrink-0" />
              Print
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="gold-outline-btn rounded-full py-2.5 min-h-[44px] px-2 text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
            >
              {copied ? <Check className="w-4 h-4 text-[#f5cf6e] shrink-0" /> : <Share2 className="w-4 h-4 text-[#f5cf6e] shrink-0" />}
              {copied ? 'Copied' : 'Share'}
            </button>
          </div>
        </div>
      </div>

      <BottomNav active="certificate" onNavigate={onNavigate} />
    </div>
  );
}
