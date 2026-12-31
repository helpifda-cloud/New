import React, { useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  KeyRound,
  Link2,
  Lock,
  Printer,
  Share2,
  ShieldCheck,
  UserPlus,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  DEFAULT_CERTIFICATE_SETTINGS,
  type CertificateSettings,
  type Participant,
  type ScreenId,
} from '../../data/coutureData';
import { copyTextSafely } from '../../utils/nativeBridge';
import { BottomNav, ScreenHeader } from '../CoutureChrome';
import { CertificateDocument } from '../CertificateDocument';

interface CertificateScreenProps {
  ownParticipant: Participant | null;
  certSettings?: CertificateSettings;
  unreadCount: number;
  onOpenMenu: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
  onLoginByLookup: (query: string) => boolean;
  onShareCertificate: (participant: Participant) => void;
  onToast: (msg: string) => void;
}

export function CertificateScreen({
  ownParticipant,
  certSettings = DEFAULT_CERTIFICATE_SETTINGS,
  unreadCount,
  onOpenMenu,
  onNavigate,
  onOpenNotifications,
  onLoginByLookup,
  onShareCertificate,
  onToast,
}: CertificateScreenProps) {
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState('');
  const [linkCopied, setLinkCopied] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  const isIssued = Boolean(ownParticipant?.certificateIssued);
  const certLocation =
    ownParticipant?.certificateLocation || ownParticipant?.city || 'New Delhi, India';
  const certPhoto = ownParticipant?.certificatePhoto || ownParticipant?.image || '';

  const handlePrint = () => {
    window.print();
  };

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lookupInput.trim();
    if (!cleaned) {
      setLookupError('Please enter your registered Phone Number, Email, or Pass ID.');
      return;
    }
    const found = onLoginByLookup(cleaned);
    if (!found) {
      setLookupError('No matching participant found. Please check your details or Register below.');
    } else {
      setLookupError('');
      setLookupInput('');
    }
  };

  const handleCopyCertLink = async () => {
    if (!ownParticipant?.certificateLink) return;
    const ok = await copyTextSafely(ownParticipant.certificateLink);
    if (ok) {
      setLinkCopied(true);
      onToast('Official certificate link copied!');
      window.setTimeout(() => setLinkCopied(false), 2000);
    } else {
      onToast(ownParticipant.certificateLink);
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

      <div className="text-center px-4 pt-3 pb-3">
        <div className="inline-flex items-center gap-2">
          <Award className="w-7 h-7 text-[#f5cf6e]" />
          <h1
            className="gold-text text-[26px] sm:text-[32px] font-bold tracking-[0.05em]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            My Certificate
          </h1>
        </div>
        <p className="text-[12.5px] italic text-[#f5e3b3] font-serif mt-0.5">
          Private participant certificate — issued &amp; verified exclusively by Admin
        </p>
      </div>

      {!ownParticipant ? (
        /* STRICT PRIVACY GATE: Unregistered visitors cannot view ANY certificate */
        <div className="px-4 py-5 flex-1 flex items-center justify-center">
          <div className="gold-card-glow rounded-[26px] p-5 sm:p-6 max-w-md w-full text-center space-y-4">
            <div className="w-18 h-18 rounded-full bg-[#092042] border-2 border-[#f5cf6e]/80 flex items-center justify-center mx-auto shadow-[0_0_28px_rgba(243,200,97,0.3)]">
              <Lock className="w-8 h-8 text-[#f5cf6e]" />
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 gold-outline-btn rounded-full px-3.5 py-1 text-[11px] font-bold text-[#ffe89e] mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                Registration Required
              </span>
              <h2
                className="gold-text text-[22px] font-bold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Certificate Locked
              </h2>
              <p className="text-[13px] text-[#e6eefc] mt-2 leading-relaxed">
                Unregistered visitors cannot view certificates. Register to join COUTURE D&apos;OR
                2026, or sign in with your registered Phone, Email, or Pass ID to check your own
                certificate.
              </p>
            </div>

            {/* Participant Pass Lookup / Sign In */}
            <form onSubmit={handleLookupSubmit} className="gold-card rounded-2xl p-3.5 space-y-2.5 text-left">
              <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#fce597]">
                <KeyRound className="w-3.5 h-3.5 text-[#f5cf6e]" />
                <span>Already Registered? Find My Certificate</span>
              </div>
              <input
                type="text"
                value={lookupInput}
                onChange={(e) => {
                  setLookupInput(e.target.value);
                  setLookupError('');
                }}
                placeholder="Registered Phone, Email, or Pass ID (e.g. CD-2026-...)"
                className="w-full rounded-xl bg-[#071a38] border border-[#f3c861]/50 px-3.5 py-2.5 text-[12.5px] text-white placeholder:text-[#96add1] focus:outline-none focus:border-[#fff0ba]"
              />
              {lookupError && <p className="text-[11.5px] text-red-300">{lookupError}</p>}
              <button
                type="submit"
                className="w-full min-h-[42px] gold-outline-btn rounded-full px-4 py-2 text-[12.5px] font-bold cursor-pointer active:scale-95"
              >
                Access My Certificate →
              </button>
            </form>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="w-full min-h-[46px] gold-btn gold-shimmer-cta rounded-full px-5 py-2.5 text-[13.5px] font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <UserPlus className="w-4 h-4" />
                Register Now →
              </button>
            </div>
          </div>
        </div>
      ) : !isIssued ? (
        /* Registered, waiting for Admin verification & issuance (Zero Admin access here!) */
        <div className="px-4 py-6 flex-1 flex items-center justify-center">
          <div className="gold-card-glow rounded-[26px] p-6 max-w-md w-full text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-[#092042] border-2 border-[#f5cf6e]/80 flex items-center justify-center mx-auto shadow-[0_0_28px_rgba(243,200,97,0.3)]">
              <Lock className="w-9 h-9 text-[#f5cf6e]" />
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 gold-outline-btn rounded-full px-3.5 py-1 text-[11px] font-bold text-[#ffe89e] mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                Awaiting Admin Approval
              </span>
              <h2
                className="gold-text text-[22px] font-bold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Certificate Not Issued Yet
              </h2>
              <p className="text-[13px] text-[#e6eefc] mt-2 leading-relaxed">
                Hello <strong className="text-white">{ownParticipant.name}</strong>! Your registration
                (Pass ID: <span className="tabular-nums text-[#ffe99e]">{ownParticipant.certId}</span>)
                has been submitted to the COUTURE D&apos;OR Admin Team. Your official certificate will
                unlock here once verified and issued.
              </p>
            </div>

            <div className="gold-card rounded-xl p-3 text-[11.5px] text-[#e7d4a2] text-left space-y-1">
              <div>• Only you can view your own issued certificate.</div>
              <div>• Other participants&apos; certificates remain strictly private.</div>
              <div>• Official name, category, photo, signatures &amp; link are verified by Admin.</div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="w-full min-h-[44px] gold-outline-btn rounded-full px-5 py-2.5 text-[12.5px] font-bold cursor-pointer active:scale-95"
            >
              Back to My Profile
            </button>
          </div>
        </div>
      ) : (
        /* Issued Certificate Preview + Official Link + PDF/Print/Share */
        <div className="px-3.5 pb-4 flex-1 space-y-3.5">
          <div className="flex items-center justify-between gap-2 px-1">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#ffe99e] min-w-0">
              <ShieldCheck className="w-4 h-4 text-[#f5cf6e] shrink-0" />
              <span className="truncate">Issued to {ownParticipant.name}</span>
            </span>
            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#fce597] hover:text-white cursor-pointer shrink-0 whitespace-nowrap gold-outline-btn rounded-full px-3 py-1"
            >
              <ZoomIn className="w-3.5 h-3.5 shrink-0" />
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
            certificateLink={ownParticipant.certificateLink}
            certSettings={certSettings}
          />

          {/* Official Verified Link Card (if Admin added a certificate link) */}
          {ownParticipant.certificateLink && (
            <div className="gold-card rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[#fce597] flex items-center gap-1.5 uppercase tracking-wider">
                  <Link2 className="w-3.5 h-3.5 text-[#f5cf6e]" />
                  Official Certificate Link
                </div>
                <p className="text-[12px] text-[#e6eefc] truncate mt-0.5">
                  {ownParticipant.certificateLink}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyCertLink}
                  className="min-h-[38px] gold-outline-btn rounded-full px-3.5 py-1.5 text-[11.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  {linkCopied ? (
                    <Check className="w-3.5 h-3.5 text-[#f5cf6e]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#f5cf6e]" />
                  )}
                  {linkCopied ? 'Copied' : 'Copy'}
                </button>
                <a
                  href={ownParticipant.certificateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] gold-btn rounded-full px-3.5 py-1.5 text-[11.5px] font-extrabold inline-flex items-center gap-1.5 active:scale-95"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open Link
                </a>
              </div>
            </div>
          )}

          {/* Read-only Certificate Summary & Actions */}
          <div className="gold-card rounded-2xl p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-[12px]">
              <div className="rounded-xl bg-[#071a38] border border-[#f3c861]/30 p-2.5">
                <div className="text-[10px] text-[#c7d7f0] uppercase tracking-wider">Holder</div>
                <div className="font-bold text-white truncate mt-0.5">{ownParticipant.name}</div>
              </div>
              <div className="rounded-xl bg-[#071a38] border border-[#f3c861]/30 p-2.5">
                <div className="text-[10px] text-[#c7d7f0] uppercase tracking-wider">Location</div>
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
                onClick={() => onShareCertificate(ownParticipant)}
                className="gold-outline-btn rounded-full py-2.5 min-h-[44px] px-2 text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
              >
                <Share2 className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                Share
              </button>
            </div>

            <p className="text-[11px] text-center text-[#c7d7f0]">
              Need changes to your name, photo, or location? Please contact the COUTURE D&apos;OR
              Admin.
            </p>
          </div>
        </div>
      )}

      <BottomNav active="certificate" onNavigate={onNavigate} />

      {/* Full-Screen Zoomable Certificate Modal */}
      {fullscreenOpen && ownParticipant && (
        <div
          className="fixed inset-0 z-50 bg-[#041024]/95 backdrop-blur-md flex flex-col items-center justify-center p-3"
          onClick={() => setFullscreenOpen(false)}
        >
          <button
            type="button"
            onClick={() => setFullscreenOpen(false)}
            aria-label="Close full view"
            className="self-end mb-3 w-10 h-10 rounded-full bg-[#071a38] border border-[#f5cf6e] text-[#fce597] flex items-center justify-center cursor-pointer"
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
              certificateLink={ownParticipant.certificateLink}
              certSettings={certSettings}
            />
          </div>
        </div>
      )}
    </div>
  );
}
