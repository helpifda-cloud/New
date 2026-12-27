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

      <div className="text-center px-4 pt-1 pb-3">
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

      {/* Live Horizontal Parchment Certificate matching WA0023 */}
      <div className="px-3 pb-4 overflow-x-auto">
        <div
          id="printable-certificate"
          className="cert-parchment relative min-w-[600px] sm:min-w-0 w-full rounded-[18px] border-[3px] border-[#e6b34b] shadow-[0_0_32px_rgba(243,200,97,0.32)] overflow-hidden p-4 sm:p-5 text-[#1b1205]"
        >
          {/* Corner Black-Gold Frame Accent */}
          <div className="pointer-events-none absolute inset-1.5 border border-[#c8932c]/70 rounded-[13px]" />

          <div className="relative z-10 grid grid-cols-12 gap-3 items-stretch">
            {/* Left Portrait Column */}
            <div className="col-span-4 flex flex-col items-center justify-between">
              <p className="gold-text-script text-[20px] leading-none self-start -mt-1">
                Dream · Design · Shine
              </p>

              <div className="relative mt-2 w-full max-w-[175px]">
                <div className="p-[3px] rounded-xl bg-gradient-to-b from-[#fff2be] via-[#e2aa3d] to-[#9b6a15] shadow-lg">
                  <SafeImage
                    src="/assets/extracted/cert-portrait.jpg"
                    alt={name}
                    className="w-full aspect-[3/3.9] object-cover object-top rounded-lg"
                  />
                </div>
                <div className="gold-btn rounded-full px-4 py-1 text-center -mt-4 mx-auto w-[92%] relative z-10 shadow-md">
                  <div className="font-serif italic font-bold text-[15px] leading-tight">
                    Participant
                  </div>
                  <div className="flex items-center justify-center gap-0.5 text-[#160e02]">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="w-2.5 h-2.5 fill-[#160e02]" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3 self-start gold-card rounded-full px-3 py-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#fff1ca]">
                <MapPin className="w-3 h-3 text-[#f5cf6e]" />
                New Delhi, India
              </div>
            </div>

            {/* Center Certificate Copy */}
            <div className="col-span-6 flex flex-col items-center text-center justify-between py-1">
              <div>
                <CrownMark className="w-12 h-6 mx-auto -mb-0.5" />
                <h2
                  className="text-[22px] sm:text-[26px] font-extrabold tracking-[0.06em] text-[#b47c18] leading-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  COUTURE D&apos;OR
                </h2>
                <p className="text-[8.5px] font-bold tracking-[0.26em] text-[#5c4316] mt-1">
                  FASHION · TALENT · EXCELLENCE
                </p>

                <div className="mt-2.5 gold-btn rounded-md px-5 py-1.5 shadow-md">
                  <div
                    className="text-[16px] sm:text-[18px] font-extrabold tracking-[0.06em] leading-none"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    CERTIFICATE
                  </div>
                  <div className="text-[8.5px] font-bold tracking-[0.2em] mt-0.5">
                    ★ OF PARTICIPATION ★
                  </div>
                </div>
              </div>

              <div className="my-2">
                <p className="text-[11px] italic font-serif text-[#4d3914]">
                  This is to certify that
                </p>
                <p
                  className="text-[34px] sm:text-[42px] leading-[1.05] text-[#140d04] mt-0.5 break-words"
                  style={{ fontFamily: 'var(--font-script)' }}
                >
                  {name || 'Participant Name'}
                </p>
                <div className="h-[1.5px] w-44 mx-auto bg-gradient-to-r from-transparent via-[#c8932c] to-transparent my-1" />
                <p className="text-[10.5px] leading-snug text-[#2f220b] max-w-[260px] mx-auto font-medium">
                  has successfully participated in the{' '}
                  <strong className="text-[#9a6710]">COUTURE D&apos;OR Fashion Event</strong> as a
                </p>
                <div className="mt-1.5 inline-flex items-center gap-2">
                  <LaurelSide className="w-4 h-7" />
                  <span className="bg-[#140e06] border border-[#e2aa3d] text-[#ffe599] font-serif italic font-bold text-[14px] px-6 py-0.5 rounded-md">
                    {category}
                  </span>
                  <LaurelSide flip className="w-4 h-7" />
                </div>
                <p className="text-[10px] italic text-[#3c2b0e] mt-1.5 max-w-[250px] mx-auto">
                  and has showcased exceptional talent, creativity and passion for fashion.
                </p>
              </div>

              {/* Signatures & Gold Seal */}
              <div className="w-full grid grid-cols-3 items-end gap-2 mt-1">
                <div className="text-center">
                  <p className="text-[18px] leading-none text-[#1f1608]" style={{ fontFamily: 'var(--font-script)' }}>
                    Mehta
                  </p>
                  <div className="h-[1px] bg-[#3b2b10] mt-0.5 mb-0.5" />
                  <div className="text-[8.5px] font-bold text-[#1d1407]">Organizer</div>
                  <div className="text-[7px] text-[#56411d]">COUTURE D&apos;OR</div>
                </div>

                <div className="flex justify-center">
                  <SafeImage
                    src="/assets/extracted/cert-seal.jpg"
                    alt="Official Gold Seal"
                    className="w-14 h-14 object-contain rounded-full shadow-md"
                  />
                </div>

                <div className="text-center">
                  <p className="text-[18px] leading-none text-[#1f1608]" style={{ fontFamily: 'var(--font-script)' }}>
                    A. Arora
                  </p>
                  <div className="h-[1px] bg-[#3b2b10] mt-0.5 mb-0.5" />
                  <div className="text-[8.5px] font-bold text-[#1d1407]">Event Director</div>
                  <div className="text-[7px] text-[#56411d]">COUTURE D&apos;OR</div>
                </div>
              </div>
            </div>

            {/* Right Statue & QR Column */}
            <div className="col-span-2 flex flex-col items-center justify-between">
              <SafeImage
                src="/assets/extracted/cert-statue.jpg"
                alt="Golden Couture Statue"
                className="w-full max-h-[195px] object-contain"
              />
              <div className="flex flex-col items-center">
                <QrCodeSvg value={defaultCertId} className="w-16 h-16 shadow-sm border border-[#c8932c]/40" />
                <span className="text-[7.5px] font-bold text-[#2b1e0a] mt-1 whitespace-nowrap">
                  Certificate ID
                </span>
                <span className="text-[8px] font-extrabold text-[#140d04] tabular-nums whitespace-nowrap">
                  {defaultCertId}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Personalization Controls */}
      <div className="px-3 pb-3 flex-1">
        <div className="gold-card rounded-2xl p-3.5 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="block">
              <span className="text-[11px] font-bold text-[#fce597]">Participant Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-xl bg-[#0c0803] border border-[#f3c861]/50 px-3 py-2 text-[13px] text-white focus:outline-none focus:border-[#fff0ba]"
              />
            </label>
            <label className="block">
              <span className="text-[11px] font-bold text-[#fce597]">Category Role</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full rounded-xl bg-[#0c0803] border border-[#f3c861]/50 px-3 py-2 text-[13px] text-white focus:outline-none focus:border-[#fff0ba] cursor-pointer"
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
              className="gold-btn rounded-full py-2.5 px-3 text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Save PDF
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="gold-outline-btn rounded-full py-2.5 px-3 text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#f5cf6e]" />
              Print
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="gold-outline-btn rounded-full py-2.5 px-3 text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-[#f5cf6e]" /> : <Share2 className="w-4 h-4 text-[#f5cf6e]" />}
              {copied ? 'Copied' : 'Share'}
            </button>
          </div>
        </div>
      </div>

      <BottomNav active="certificate" onNavigate={onNavigate} />
    </div>
  );
}
