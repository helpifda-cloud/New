import React, { useState } from 'react';
import {
  Award,
  Check,
  Download,
  Lock,
  Printer,
  Share2,
  ShieldCheck,
  ZoomIn,
  X,
} from 'lucide-react';
import type { Participant, ScreenId } from '../../data/coutureData';
import { BottomNav, ScreenHeader } from '../CoutureChrome';
import { CertificateDocument } from '../CertificateDocument';

interface CertificateScreenProps {
  ownParticipant: Participant;
  unreadCount: number;
  onOpenMenu: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
  onToast: (msg: string) => void;
}

export function CertificateScreen({
  ownParticipant,
  unreadCount,
  onOpenMenu,
  onNavigate,
  onOpenNotifications,
  onToast,
}: CertificateScreenProps) {
  const [copied, setCopied] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  const isIssued = Boolean(ownParticipant.certificateIssued);
  const certLocation = ownParticipant.certificateLocation || ownParticipant.city || 'New Delhi, India';
  const certPhoto = ownParticipant.certificatePhoto || ownParticipant.image;

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    const shareText = `Official COUTURE D'OR Certificate of Participation for ${ownParticipant.name} (${ownParticipant.category}) — ID: ${ownParticipant.certId}`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      onToast('Certificate details copied to clipboard!');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast(`Certificate ID: ${ownParticipant.certId}`);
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
            My Certificate
          </h1>
        </div>
        <p className="text-[12.5px] italic text-[#f5e3b3] font-serif">
          Private participant certificate — issued &amp; verified exclusively by Admin
        </p>
      </div>

      {!isIssued ? (
        /* Locked state until Admin approves & issues this participant's certificate */
        <div className="px-4 py-6 flex-1 flex items-center justify-center">
          <div className="gold-card-glow rounded-[26px] p-6 max-w-md w-full text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-[#1a1206] border-2 border-[#f5cf6e]/70 flex items-center justify-center mx-auto shadow-[0_0_28px_rgba(243,200,97,0.3)]">
              <Lock className="w-9 h-9 text-[#f5cf6e]" />
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 gold-outline-btn rounded-full px-3.5 py-1 text-[11px] font-bold text-[#ffe89e] mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                Protected Access
              </span>
              <h2
                className="gold-text text-[22px] font-bold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Certificate Not Issued Yet
              </h2>
              <p className="text-[13px] text-[#f2dfb0] mt-2 leading-relaxed">
                Hello <strong className="text-white">{ownParticipant.name}</strong>! Your official
                Certificate of Participation (<span className="tabular-nums text-[#ffe99e]">{ownParticipant.certId}</span>)
                is awaiting approval and issuance by the COUTURE D&apos;OR Admin.
              </p>
            </div>

            <div className="gold-card rounded-xl p-3 text-[11.5px] text-[#e7d4a2] text-left space-y-1">
              <div>• Only you can view your own issued certificate.</div>
              <div>• Other participants&apos; certificates are strictly private.</div>
              <div>• Admin controls photo, name, location &amp; issue status.</div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="w-full min-h-[44px] gold-outline-btn rounded-full px-5 py-2.5 text-[12.5px] font-bold cursor-pointer active:scale-95"
            >
              Admin Panel: Issue Certificate →
            </button>
          </div>
        </div>
      ) : (
        /* Read-only exact Certificate Preview + Download/Print/Share */
        <div className="px-3.5 pb-4 flex-1 space-y-3.5">
          {/* Verified Participant Privacy Badge */}
          <div className="flex items-center justify-between gap-2 px-1">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#ffe99e]">
              <ShieldCheck className="w-4 h-4 text-[#f5cf6e]" />
              Issued to {ownParticipant.name}
            </span>
            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#fce597] hover:text-white cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              Full View
            </button>
          </div>

          <CertificateDocument
            id="printable-certificate"
            name={ownParticipant.name}
            category={ownParticipant.category}
            location={certLocation}
            certId={ownParticipant.certId}
            photoUrl={certPhoto}
          />

          {/* Read-only Certificate Summary & Actions (ALL editing moved to Admin Panel) */}
          <div className="gold-card rounded-2xl p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-[12px]">
              <div className="rounded-xl bg-[#0e0a05] border border-[#f3c861]/25 p-2.5">
                <div className="text-[10px] text-[#d5be87] uppercase tracking-wider">Holder</div>
                <div className="font-bold text-white truncate mt-0.5">{ownParticipant.name}</div>
              </div>
              <div className="rounded-xl bg-[#0e0a05] border border-[#f3c861]/25 p-2.5">
                <div className="text-[10px] text-[#d5be87] uppercase tracking-wider">Location</div>
                <div className="font-bold text-white truncate mt-0.5">{certLocation}</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="gold-btn gold-shimmer-cta rounded-full py-2.5 min-h-[44px] px-2 text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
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
                {copied ? (
                  <Check className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                ) : (
                  <Share2 className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                )}
                {copied ? 'Copied' : 'Share'}
              </button>
            </div>

            <p className="text-[11px] text-center text-[#c9b482]">
              Need changes to your name, photo, or location? Please contact the COUTURE D&apos;OR Admin.
            </p>
          </div>
        </div>
      )}

      <BottomNav active="certificate" onNavigate={onNavigate} />

      {/* Full-Screen Zoomable Certificate Modal */}
      {fullscreenOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-3"
          onClick={() => setFullscreenOpen(false)}
        >
          <button
            type="button"
            onClick={() => setFullscreenOpen(false)}
            aria-label="Close full view"
            className="self-end mb-3 w-10 h-10 rounded-full bg-black/80 border border-[#f5cf6e] text-[#fce597] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-full max-w-[820px]" onClick={(e) => e.stopPropagation()}>
            <CertificateDocument
              name={ownParticipant.name}
              category={ownParticipant.category}
              location={certLocation}
              certId={ownParticipant.certId}
              photoUrl={certPhoto}
            />
          </div>
        </div>
      )}
    </div>
  );
}
