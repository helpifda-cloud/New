import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Disc3,
  Film,
  Frame,
  IndianRupee,
  Link2,
  Lock,
  Music2,
  Pause,
  Play,
  Plus,
  ShieldCheck,
  Trash2,
  Trophy,
  Type,
  Unlock,
  Upload,
  UserCheck,
  Users,
  Video,
} from 'lucide-react';
import {
  CERTIFICATE_NAME_FONTS,
  type AdminMusicTrack,
  type AwardCategory,
  type CertificateSettings,
  type Participant,
  type ParticipantCategory,
  type ProfileFrameId,
  type ScreenId,
  type VideoItem,
} from '../../data/coutureData';
import { extractVideoMeta } from '../../utils/videoStore';
import { RUNWAY_TRACKS, runwayAudio } from '../../utils/runwayAudio';
import { BottomNav, SafeImage, ScreenHeader } from '../CoutureChrome';
import { CertificateDocument } from '../CertificateDocument';
import { PROFILE_FRAME_PRESETS, ProfilePhotoFrame } from '../ProfilePhotoFrame';

type AdminTab = 'certificates' | 'frames' | 'music' | 'config' | 'registrations';

interface AdminPanelScreenProps {
  participants: Participant[];
  currentUserParticipantId: string | null;
  activeFrameId: ProfileFrameId;
  customFramePng: string | null;
  certSettings: CertificateSettings;
  registrationFees: Record<string, number>;
  awards: AwardCategory[];
  adminTracks: AdminMusicTrack[];
  uploadedVideos: VideoItem[];
  unreadCount: number;
  onOpenMenu: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
  onUpdateParticipant: (id: string, patch: Partial<Participant>) => void;
  onUpdateCertSettings: (patch: Partial<CertificateSettings>) => void;
  onUpdateFee: (category: string, fee: number) => void;
  onUpdateAwards: (awards: AwardCategory[]) => void;
  onSetCurrentUser: (id: string | null) => void;
  onSelectFrame: (frameId: ProfileFrameId) => void;
  onUploadCustomFrame: (dataUrl: string | null) => void;
  onAddAdminTrack: (track: AdminMusicTrack) => void;
  onDeleteAdminTrack: (id: string) => void;
  onUploadVideo: (file: File, meta: { title: string; category: VideoItem['category']; description: string; thumbnail: string; duration: string; objectUrl: string }) => Promise<void>;
  onDeleteUploadedVideo: (id: string) => void;
  onToast: (msg: string) => void;
}

const FEE_CATEGORIES = ['Model', 'Fashion Designer', 'Fashion', 'Talent', 'Others'];

export function AdminPanelScreen({
  participants,
  currentUserParticipantId,
  activeFrameId,
  customFramePng,
  certSettings,
  registrationFees,
  awards,
  adminTracks,
  uploadedVideos,
  unreadCount,
  onOpenMenu,
  onNavigate,
  onOpenNotifications,
  onUpdateParticipant,
  onUpdateCertSettings,
  onUpdateFee,
  onUpdateAwards,
  onSetCurrentUser,
  onSelectFrame,
  onUploadCustomFrame,
  onAddAdminTrack,
  onDeleteAdminTrack,
  onUploadVideo,
  onDeleteUploadedVideo,
  onToast,
}: AdminPanelScreenProps) {
  const [tab, setTab] = useState<AdminTab>('certificates');
  const [selectedId, setSelectedId] = useState<string>(participants[0]?.id || 'selina');
  const [trackTitle, setTrackTitle] = useState('');
  const [videoTitle, setVideoTitle] = useState('');
  const [videoCategory, setVideoCategory] = useState<VideoItem['category']>('Fashion Show');
  const [videoBusy, setVideoBusy] = useState(false);
  const [previewingId, setPreviewingId] = useState<string | null>(null);
  const [locked, setLocked] = useState(true);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const certPhotoRef = useRef<HTMLInputElement | null>(null);
  const orgSignRef = useRef<HTMLInputElement | null>(null);
  const dirSignRef = useRef<HTMLInputElement | null>(null);
  const framePngRef = useRef<HTMLInputElement | null>(null);
  const audioUploadRef = useRef<HTMLInputElement | null>(null);
  const adminVideoRef = useRef<HTMLInputElement | null>(null);

  const selected = participants.find((p) => p.id === selectedId) || participants[0];

  useEffect(() => {
    return () => {
      runwayAudio.stop();
    };
  }, []);

  const readImageDataUrl = (file: File, cb: (url: string) => void) => {
    if (!file.type.startsWith('image/')) {
      onToast('Please choose a valid image file (PNG, JPG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') cb(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCertPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !selected) return;
    readImageDataUrl(file, (url) => {
      onUpdateParticipant(selected.id, { certificatePhoto: url });
      onToast(`Updated certificate photo for ${selected.name}!`);
    });
  };

  const handleOrgSignUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    readImageDataUrl(file, (url) => {
      onUpdateCertSettings({ organizerSignImage: url });
      onToast('Organizer signature PNG uploaded!');
    });
  };

  const handleDirSignUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    readImageDataUrl(file, (url) => {
      onUpdateCertSettings({ directorSignImage: url });
      onToast('Director signature PNG uploaded!');
    });
  };

  const handleFramePngUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    readImageDataUrl(file, (url) => {
      onUploadCustomFrame(url);
      onSelectFrame('custom-png');
      onToast('Custom PNG profile frame applied!');
    });
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const url = URL.createObjectURL(file);
    const fallbackName = file.name.replace(/\.[^/.]+$/, '');
    const newTrack: AdminMusicTrack = {
      id: `admin-track-${Date.now()}`,
      name: trackTitle.trim() || fallbackName,
      url,
      addedAt: 'Just now',
    };
    onAddAdminTrack(newTrack);
    setTrackTitle('');
    onToast(`Uploaded "${newTrack.name}" — now selectable in User Videos!`);
  };

  const handleAdminVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      onToast('Please select a valid video file (MP4, MOV, or WEBM).');
      return;
    }
    if (file.size > 60 * 1024 * 1024) {
      onToast('Video must be under 60 MB.');
      return;
    }
    setVideoBusy(true);
    try {
      const meta = await extractVideoMeta(file);
      const title = videoTitle.trim() || file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
      await onUploadVideo(file, {
        title,
        category: videoCategory,
        description: `Official COUTURE D'OR ${videoCategory} reel uploaded by Admin.`,
        thumbnail: meta.thumbnail,
        duration: meta.duration,
        objectUrl: meta.objectUrl,
      });
      setVideoTitle('');
      onToast(`Video "${title}" published to Reels!`);
    } catch {
      onToast('Failed to upload video. Try a smaller MP4 clip.');
    } finally {
      setVideoBusy(false);
    }
  };

  const togglePreview = (id: string, url?: string) => {
    if (previewingId === id) {
      runwayAudio.stop();
      setPreviewingId(null);
      return;
    }
    if (url) {
      runwayAudio.playCustomUrl(url);
    } else {
      const found = RUNWAY_TRACKS.find((t) => t.id === id);
      if (found) runwayAudio.playTrack(found);
    }
    setPreviewingId(id);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === '2026') {
      setLocked(false);
      setPinInput('');
      setPinError('');
    } else {
      setPinError('Incorrect PIN. Demo Admin PIN is 2026.');
    }
  };

  const handleAwardFieldChange = (
    awardId: string,
    field: keyof AwardCategory,
    value: string,
  ) => {
    onUpdateAwards(
      awards.map((a) => (a.id === awardId ? { ...a, [field]: value } : a)),
    );
  };

  const handleAddAwardCategory = () => {
    const nextAward: AwardCategory = {
      id: `award-${Date.now()}`,
      title: 'New Couture Honor',
      shortTitle: 'New Honor',
      firstPrize: '₹1,00,000',
      secondPrize: '₹50,000',
      thirdPrize: '₹25,000',
      criteria: 'Honoring excellence and runway distinction at COUTURE D\'OR 2026.',
      iconType: 'rising',
    };
    onUpdateAwards([...awards, nextAward]);
    onToast('New Award Category added!');
  };

  const registeredOnly = participants.filter((p) => p.isUserRegistered);

  if (locked) {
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
        <div className="flex-1 flex items-center justify-center p-4">
          <form
            onSubmit={handleUnlock}
            className="gold-card-glow rounded-[26px] p-6 max-w-sm w-full text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-[#092042] border-2 border-[#f5cf6e] flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7 text-[#f5cf6e]" />
            </div>
            <h1
              className="gold-text text-[22px] font-bold"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Admin Studio Locked
            </h1>
            <p className="text-[12.5px] text-[#e7d4a2]">
              Authorized COUTURE D&apos;OR Admin access only. Enter PIN (
              <strong className="text-[#ffe99e]">2026</strong>) to manage registrations,
              certificates, frames, music, fees &amp; awards.
            </p>
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter Admin PIN"
              className="w-full rounded-xl bg-[#071a38] border border-[#f3c861]/55 px-4 py-2.5 text-center text-white tracking-[0.25em] focus:outline-none focus:border-[#fff0ba]"
            />
            {pinError && <p className="text-[12px] text-red-300">{pinError}</p>}
            <button
              type="submit"
              className="w-full min-h-[44px] gold-btn rounded-full py-2.5 font-extrabold text-[13.5px] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
              Unlock Admin Studio
            </button>
          </form>
        </div>
        <BottomNav active="home" onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <div className="min-h-full flex flex-col luxury-stage-bg gold-ribbon-wave screen-enter">
      <input
        ref={certPhotoRef}
        type="file"
        accept="image/*"
        onChange={handleCertPhotoUpload}
        className="hidden"
      />
      <input
        ref={orgSignRef}
        type="file"
        accept="image/png,image/*"
        onChange={handleOrgSignUpload}
        className="hidden"
      />
      <input
        ref={dirSignRef}
        type="file"
        accept="image/png,image/*"
        onChange={handleDirSignUpload}
        className="hidden"
      />
      <input
        ref={framePngRef}
        type="file"
        accept="image/png,image/webp,image/*"
        onChange={handleFramePngUpload}
        className="hidden"
      />
      <input
        ref={audioUploadRef}
        type="file"
        accept="audio/*"
        onChange={handleAudioUpload}
        className="hidden"
      />
      <input
        ref={adminVideoRef}
        type="file"
        accept="video/mp4,video/webm,video/quicktime,video/*"
        onChange={handleAdminVideoUpload}
        className="hidden"
      />

      <ScreenHeader
        mode="menu"
        compactBrand={true}
        unreadCount={unreadCount}
        onMenu={onOpenMenu}
        onBack={() => {}}
        onOpenNotifications={onOpenNotifications}
      />

      {/* Admin Header */}
      <div className="px-3.5 pt-2 pb-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#f5cf6e] shrink-0" />
            <h1
              className="gold-text text-[22px] sm:text-[26px] font-bold tracking-[0.04em] truncate"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Admin Studio
            </h1>
          </div>
          <p className="text-[11.5px] text-[#e7d4a2]">
            Registrations inbox, certificates, frames, music, fees &amp; awards
          </p>
        </div>
        <button
          type="button"
          onClick={() => setLocked(true)}
          className="gold-outline-btn rounded-full px-3.5 min-h-[38px] text-[11px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <Lock className="w-3.5 h-3.5 text-[#f5cf6e]" />
          Lock
        </button>
      </div>

      {/* Admin Tab Bar */}
      <div className="px-3.5 pb-3 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 min-w-max">
          {[
            { id: 'registrations' as AdminTab, label: `Registrations (${registeredOnly.length} New)`, icon: Users },
            { id: 'certificates' as AdminTab, label: 'Certificates', icon: Award },
            { id: 'config' as AdminTab, label: 'Fees & Awards', icon: Trophy },
            { id: 'frames' as AdminTab, label: 'Profile Frames', icon: Frame },
            { id: 'music' as AdminTab, label: `Videos & Music (${uploadedVideos.length})`, icon: Film },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`min-h-[42px] px-4 py-2 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer active:scale-95 ${
                tab === id ? 'gold-btn' : 'gold-outline-btn text-[#fff2cc]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ===== TAB 1: CERTIFICATES EDITOR & ISSUER ===== */}
      {tab === 'certificates' && selected && (
        <div className="px-3.5 pb-4 space-y-3.5 flex-1">
          {/* Auto-Issue Toggle Card */}
          <div className="gold-card rounded-2xl p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[13px] font-bold text-[#ffe99e]">
                Automatic Certificate Issuance
              </div>
              <p className="text-[11px] text-[#e7d4a2] leading-snug">
                When ON, newly registered participants automatically receive their certificate with
                your Organizer &amp; Director signatures.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = !certSettings.autoIssueOnRegister;
                onUpdateCertSettings({ autoIssueOnRegister: next });
                onToast(
                  next
                    ? 'Auto-Issue enabled for new registrations!'
                    : 'Manual Admin approval enabled for certificates.',
                );
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-[11.5px] font-extrabold cursor-pointer transition-all ${
                certSettings.autoIssueOnRegister
                  ? 'gold-btn'
                  : 'border border-[#f3c861]/45 bg-[#071a38] text-[#e7d4a2]'
              }`}
            >
              {certSettings.autoIssueOnRegister ? 'ON (Auto)' : 'OFF (Manual)'}
            </button>
          </div>

          {/* Participant Selector */}
          <div className="gold-card rounded-2xl p-3 space-y-2">
            <span className="text-[11px] font-bold text-[#fce597] uppercase tracking-wider">
              Select Participant to Edit / Issue
            </span>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {participants.map((p) => {
                const active = p.id === selected.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedId(p.id)}
                    className={`shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                      active ? 'gold-btn' : 'bg-[#081d3f] border border-[#f3c861]/35 text-[#e6eefc]'
                    }`}
                  >
                    {p.certificateIssued ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Lock className="w-3 h-3 opacity-75 shrink-0" />
                    )}
                    {p.name.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Certificate Preview */}
          <CertificateDocument
            name={selected.name}
            category={selected.category}
            location={selected.certificateLocation || selected.city || 'New Delhi, India'}
            certId={selected.certId}
            photoUrl={selected.certificatePhoto || selected.image}
            certificateLink={selected.certificateLink}
            certSettings={certSettings}
          />

          {/* Per-Participant Edit & Issue Form */}
          <div className="gold-card-glow rounded-2xl p-4 space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#f3c861]/25">
              <div>
                <div className="text-[13px] font-bold text-white flex items-center gap-1.5">
                  Status:{' '}
                  {selected.certificateIssued ? (
                    <span className="text-emerald-300">Issued (Visible to Participant)</span>
                  ) : (
                    <span className="text-amber-300">Pending (Hidden from User)</span>
                  )}
                </div>
                <p className="text-[11px] text-[#d9c28a]">
                  Only this participant can see their certificate once issued.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = !selected.certificateIssued;
                  onUpdateParticipant(selected.id, { certificateIssued: next });
                  onToast(
                    next
                      ? `Certificate ISSUED for ${selected.name}!`
                      : `Certificate REVOKED for ${selected.name}.`,
                  );
                }}
                className={`min-h-[44px] rounded-full px-5 py-2 text-[12.5px] font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer active:scale-95 ${
                  selected.certificateIssued
                    ? 'border border-red-500/60 bg-red-950/50 text-red-200'
                    : 'gold-btn gold-shimmer-cta'
                }`}
              >
                {selected.certificateIssued ? (
                  <>
                    <Lock className="w-4 h-4" />
                    Revoke Certificate
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" strokeWidth={3} />
                    Issue Certificate
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-[11.5px] font-bold text-[#fce597]">Participant Name</span>
                <input
                  type="text"
                  value={selected.name}
                  onChange={(e) => onUpdateParticipant(selected.id, { name: e.target.value })}
                  className="mt-1 w-full rounded-xl bg-[#071a38] border border-[#f3c861]/50 px-3.5 py-2.5 text-white focus:outline-none focus:border-[#fff0ba]"
                />
              </label>

              <label className="block">
                <span className="text-[11.5px] font-bold text-[#fce597]">Category Role</span>
                <select
                  value={selected.category}
                  onChange={(e) =>
                    onUpdateParticipant(selected.id, {
                      category: e.target.value as ParticipantCategory,
                    })
                  }
                  className="mt-1 w-full rounded-xl bg-[#071a38] border border-[#f3c861]/50 px-3.5 py-2.5 text-white focus:outline-none focus:border-[#fff0ba] cursor-pointer"
                >
                  {['Model', 'Fashion', 'Designer'].map((c) => (
                    <option key={c} value={c} className="bg-[#091f42]">
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-[11.5px] font-bold text-[#fce597]">Location on Certificate</span>
                <input
                  type="text"
                  value={selected.certificateLocation || selected.city}
                  onChange={(e) =>
                    onUpdateParticipant(selected.id, { certificateLocation: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl bg-[#071a38] border border-[#f3c861]/50 px-3.5 py-2.5 text-white focus:outline-none focus:border-[#fff0ba]"
                />
              </label>

              <label className="block">
                <span className="text-[11.5px] font-bold text-[#fce597]">Certificate ID</span>
                <input
                  type="text"
                  value={selected.certId}
                  onChange={(e) => onUpdateParticipant(selected.id, { certId: e.target.value })}
                  className="mt-1 w-full rounded-xl bg-[#071a38] border border-[#f3c861]/50 px-3.5 py-2.5 text-white tabular-nums focus:outline-none focus:border-[#fff0ba]"
                />
              </label>

              <label className="sm:col-span-2 block">
                <span className="text-[11.5px] font-bold text-[#fce597] inline-flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-[#f5cf6e]" />
                  Official Certificate Link (Optional external URL)
                </span>
                <input
                  type="url"
                  value={selected.certificateLink || ''}
                  onChange={(e) =>
                    onUpdateParticipant(selected.id, { certificateLink: e.target.value })
                  }
                  placeholder="https://couturedor.com/certificates/CD-2026-001"
                  className="mt-1 w-full rounded-xl bg-[#071a38] border border-[#f3c861]/50 px-3.5 py-2.5 text-white placeholder:text-[#7f96bb] focus:outline-none focus:border-[#fff0ba]"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => certPhotoRef.current?.click()}
                className="min-h-[44px] gold-outline-btn rounded-full px-5 py-2 text-[12.5px] font-bold inline-flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Upload className="w-4 h-4 text-[#f5cf6e]" />
                Upload / Edit Certificate Photo
              </button>
              <button
                type="button"
                onClick={() => {
                  onSetCurrentUser(selected.id);
                  onNavigate('certificate');
                }}
                className="min-h-[44px] rounded-full border border-[#f3c861]/35 px-4 py-2 text-[12px] font-semibold text-[#e7d4a2] hover:text-white cursor-pointer"
              >
                Preview as {selected.name.split(' ')[0]} →
              </button>
            </div>
          </div>

          {/* Certificate Name Font Style Selector */}
          <div className="gold-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Type className="w-4.5 h-4.5 text-[#f5cf6e]" />
              <h3 className="text-[14px] font-bold text-[#ffe99e]">
                Certificate Name Font Style
              </h3>
            </div>
            <p className="text-[11.5px] text-[#e7d4a2] leading-snug">
              Choose the font style for the participant name on all issued certificates. Tap any
              style to preview live above.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CERTIFICATE_NAME_FONTS.map((font) => {
                const active = (certSettings.nameFontStyle || 'great-vibes') === font.id;
                return (
                  <button
                    key={font.id}
                    type="button"
                    onClick={() => {
                      onUpdateCertSettings({ nameFontStyle: font.id });
                      onToast(`Certificate name font set to ${font.label}!`);
                    }}
                    className={`rounded-xl p-2.5 text-center transition-all cursor-pointer active:scale-95 border ${
                      active
                        ? 'bg-[#fff7df] border-[#f5cf6e] ring-2 ring-[#f5cf6e]/70 text-[#071936]'
                        : 'bg-[#071a38] border-[#f3c861]/35 text-white hover:border-[#f5cf6e]'
                    }`}
                  >
                    <div
                      className="truncate px-1 leading-tight h-[34px] flex items-center justify-center"
                      style={{
                        fontFamily: font.fontFamily,
                        fontStyle: font.fontStyle,
                        fontWeight: font.fontWeight,
                        fontSize: font.uppercase ? '14px' : font.id === 'playfair-italic' ? '18px' : '24px',
                        letterSpacing: font.letterSpacing,
                        textTransform: font.uppercase ? 'uppercase' : 'none',
                      }}
                    >
                      {selected.name.split(' ')[0] || 'Selina'}
                    </div>
                    <div
                      className={`text-[10.5px] font-bold mt-1 ${
                        active ? 'text-[#071936]' : 'text-[#ffe99e]'
                      }`}
                    >
                      {font.label}
                    </div>
                    <div
                      className={`text-[9.5px] ${
                        active ? 'text-[#3a4d6e]' : 'text-[#b5c7e6]'
                      }`}
                    >
                      {font.tag}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Organizer & Director Roles & Signatures Setup */}
          <div className="gold-card rounded-2xl p-4 space-y-3.5">
            <h3 className="text-[14px] font-bold text-[#ffe99e]">
              Organizer &amp; Director Signatures (Certificate Template)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Organizer */}
              <div className="rounded-xl bg-[#071a38] border border-[#f3c861]/35 p-3 space-y-2.5">
                <div className="text-[12px] font-bold text-[#fce597]">Organizer Details</div>
                <label className="block">
                  <span className="text-[10.5px] text-[#d9c28a]">Organizer Title / Role</span>
                  <input
                    type="text"
                    value={certSettings.organizerRole}
                    onChange={(e) => onUpdateCertSettings({ organizerRole: e.target.value })}
                    placeholder="Organizer"
                    className="mt-1 w-full rounded-lg bg-[#0a2248] border border-[#f3c861]/40 px-3 py-2 text-[12.5px] text-white focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[10.5px] text-[#d9c28a]">Org. Signature Name (Text)</span>
                  <input
                    type="text"
                    value={certSettings.organizerSignText}
                    onChange={(e) => onUpdateCertSettings({ organizerSignText: e.target.value })}
                    placeholder="Mehta"
                    className="mt-1 w-full rounded-lg bg-[#0a2248] border border-[#f3c861]/40 px-3 py-2 text-[12.5px] text-white focus:outline-none"
                  />
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => orgSignRef.current?.click()}
                    className="gold-outline-btn rounded-full px-3 py-1.5 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#f5cf6e]" />
                    {certSettings.organizerSignImage ? 'Change Org. Sign PNG' : 'Upload Org. Sign PNG'}
                  </button>
                  {certSettings.organizerSignImage && (
                    <button
                      type="button"
                      onClick={() => onUpdateCertSettings({ organizerSignImage: null })}
                      className="rounded-full border border-red-500/50 px-2.5 py-1 text-[10.5px] text-red-200 cursor-pointer"
                    >
                      Remove PNG
                    </button>
                  )}
                </div>
              </div>

              {/* Director */}
              <div className="rounded-xl bg-[#071a38] border border-[#f3c861]/35 p-3 space-y-2.5">
                <div className="text-[12px] font-bold text-[#fce597]">Director Details</div>
                <label className="block">
                  <span className="text-[10.5px] text-[#d9c28a]">Director Title / Role</span>
                  <input
                    type="text"
                    value={certSettings.directorRole}
                    onChange={(e) => onUpdateCertSettings({ directorRole: e.target.value })}
                    placeholder="Event Director"
                    className="mt-1 w-full rounded-lg bg-[#0a2248] border border-[#f3c861]/40 px-3 py-2 text-[12.5px] text-white focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[10.5px] text-[#d9c28a]">Dir. Signature Name (Text)</span>
                  <input
                    type="text"
                    value={certSettings.directorSignText}
                    onChange={(e) => onUpdateCertSettings({ directorSignText: e.target.value })}
                    placeholder="A. Arora"
                    className="mt-1 w-full rounded-lg bg-[#0a2248] border border-[#f3c861]/40 px-3 py-2 text-[12.5px] text-white focus:outline-none"
                  />
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => dirSignRef.current?.click()}
                    className="gold-outline-btn rounded-full px-3 py-1.5 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#f5cf6e]" />
                    {certSettings.directorSignImage ? 'Change Dir. Sign PNG' : 'Upload Dir. Sign PNG'}
                  </button>
                  {certSettings.directorSignImage && (
                    <button
                      type="button"
                      onClick={() => onUpdateCertSettings({ directorSignImage: null })}
                      className="rounded-full border border-red-500/50 px-2.5 py-1 text-[10.5px] text-red-200 cursor-pointer"
                    >
                      Remove PNG
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== TAB 2: PROFILE PHOTO FRAMES (RECTANGLE + CUSTOM PNG) ===== */}
      {tab === 'frames' && (
        <div className="px-3.5 pb-4 space-y-4 flex-1">
          <div className="gold-card-glow rounded-[24px] p-5 flex flex-col items-center text-center">
            <span className="text-[11px] font-bold text-[#fce597] uppercase tracking-wider mb-3">
              Live Rectangular Profile Frame Preview
            </span>
            <div className="w-[210px] h-[260px] pt-1">
              <ProfilePhotoFrame
                src={selected?.image || '/assets/extracted/p-selina.jpg'}
                alt="Frame Preview"
                frameId={activeFrameId}
                customFramePng={customFramePng}
                className="w-full h-full"
              />
            </div>
            <p className="text-[12px] text-[#e7d4a2] mt-4">
              Active Frame:{' '}
              <strong className="text-[#ffe99e]">
                {PROFILE_FRAME_PRESETS.find((f) => f.id === activeFrameId)?.name}
              </strong>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {PROFILE_FRAME_PRESETS.map((preset) => {
              const active = activeFrameId === preset.id;
              const disabled = preset.id === 'custom-png' && !customFramePng;
              return (
                <button
                  key={preset.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    onSelectFrame(preset.id);
                    onToast(`Applied "${preset.name}" frame to all profiles!`);
                  }}
                  className={`rounded-2xl p-3 text-left transition-all cursor-pointer active:scale-95 disabled:opacity-50 ${
                    active ? 'gold-card-glow' : 'gold-card hover:border-[#fff0ba]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-bold text-white">{preset.name}</span>
                    {active && <CheckCircle2 className="w-4 h-4 text-[#f5cf6e] shrink-0" />}
                  </div>
                  <p className="text-[10.5px] text-[#d8c18a] mt-1 leading-snug">
                    {preset.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Custom PNG Upload Box */}
          <div className="gold-card rounded-2xl p-4 space-y-2.5">
            <h3 className="text-[14px] font-bold text-[#ffe99e] flex items-center gap-2">
              <Upload className="w-4 h-4 text-[#f5cf6e]" />
              Upload Custom Rectangular PNG Frame
            </h3>
            <p className="text-[12px] text-[#e7d4a2] leading-snug">
              Upload your transparent rectangular PNG frame here. It overlays cleanly onto every
              participant&apos;s portrait frame.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => framePngRef.current?.click()}
                className="min-h-[44px] gold-btn gold-shimmer-cta rounded-full px-5 py-2 text-[12.5px] font-extrabold inline-flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Upload className="w-4 h-4" />
                {customFramePng ? 'Replace PNG Frame' : 'Upload PNG Frame'}
              </button>
              {customFramePng && (
                <button
                  type="button"
                  onClick={() => {
                    onUploadCustomFrame(null);
                    onSelectFrame('rectangle-gold');
                    onToast('Custom PNG frame removed.');
                  }}
                  className="min-h-[44px] rounded-full border border-red-500/50 bg-red-950/40 px-4 py-2 text-[12px] font-semibold text-red-200 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  Remove PNG
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===== TAB 3: VIDEOS & MUSIC UPLOAD STUDIO (ADMIN) ===== */}
      {tab === 'music' && (
        <div className="px-3.5 pb-4 space-y-3.5 flex-1">
          {/* Official Video Upload Box */}
          <div className="gold-card-glow rounded-2xl p-4 space-y-3">
            <h3 className="text-[14.5px] font-bold text-[#ffe99e] flex items-center gap-2">
              <Video className="w-4.5 h-4.5 text-[#f5cf6e]" />
              Upload Vertical 9:16 Video Reel
            </h3>
            <p className="text-[12px] text-[#e7d4a2] leading-snug">
              Upload official runway, highlight, or backstage videos (MP4 / MOV / WEBM, max 60 MB).
              They appear instantly at the top of the Videos screen.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                placeholder="Video Title (e.g. Finale Runway Walk)"
                className="w-full rounded-xl bg-[#071a38] border border-[#f3c861]/50 px-3.5 py-2.5 text-[13px] text-white placeholder:text-[#a8bee0] focus:outline-none focus:border-[#fff0ba]"
              />
              <select
                value={videoCategory}
                onChange={(e) => setVideoCategory(e.target.value as VideoItem['category'])}
                className="w-full rounded-xl bg-[#071a38] border border-[#f3c861]/50 px-3.5 py-2.5 text-[13px] text-white focus:outline-none cursor-pointer"
              >
                <option value="Fashion Show" className="bg-[#091f42]">Fashion Show</option>
                <option value="Event Highlights" className="bg-[#091f42]">Event Highlights</option>
                <option value="Behind The Scenes" className="bg-[#091f42]">Behind The Scenes</option>
              </select>
            </div>
            <button
              type="button"
              disabled={videoBusy}
              onClick={() => adminVideoRef.current?.click()}
              className="w-full min-h-[46px] gold-btn gold-shimmer-cta rounded-full px-5 py-2.5 text-[13.5px] font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-60"
            >
              <Upload className="w-4 h-4" />
              {videoBusy ? 'Uploading Video...' : 'Select & Upload Video Reel'}
            </button>

            {uploadedVideos.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-[#f3c861]/25">
                <div className="text-[11px] font-bold text-[#fce597] uppercase tracking-wider">
                  Uploaded Reels ({uploadedVideos.length})
                </div>
                {uploadedVideos.map((v) => (
                  <div
                    key={v.id}
                    className="rounded-xl bg-[#081d3f] border border-[#f5cf6e]/40 p-2.5 flex items-center gap-2.5"
                  >
                    <SafeImage
                      src={v.thumbnail}
                      alt={v.title}
                      className="w-10 h-16 rounded-lg object-cover shrink-0 border border-[#f5cf6e]/45"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-[12.5px] font-bold text-white truncate">{v.title}</div>
                      <div className="text-[10.5px] text-[#d5be87]">
                        {v.category} · {v.duration}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteUploadedVideo(v.id)}
                      aria-label={`Delete ${v.title}`}
                      className="w-9 h-9 rounded-full border border-red-500/45 bg-red-950/40 text-red-200 flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="gold-card-glow rounded-2xl p-4 space-y-3">
            <h3 className="text-[14.5px] font-bold text-[#ffe99e] flex items-center gap-2">
              <Music2 className="w-4.5 h-4.5 text-[#f5cf6e]" />
              Upload Runway Soundtrack (Admin Only)
            </h3>
            <p className="text-[12px] text-[#e7d4a2] leading-snug">
              Only Admins can upload MP3 / WAV / M4A audio files. Users select &amp; play tracks
              inside the vertical 9:16 Videos player.
            </p>
            <input
              type="text"
              value={trackTitle}
              onChange={(e) => setTrackTitle(e.target.value)}
              placeholder="Track Name (e.g. Royal Finale Theme)"
              className="w-full rounded-xl bg-[#071a38] border border-[#f3c861]/50 px-3.5 py-2.5 text-white placeholder:text-[#a8bee0] focus:outline-none focus:border-[#fff0ba]"
            />
            <button
              type="button"
              onClick={() => audioUploadRef.current?.click()}
              className="w-full min-h-[46px] gold-btn gold-shimmer-cta rounded-full px-5 py-2.5 text-[13.5px] font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <Upload className="w-4 h-4" />
              Select &amp; Upload Audio File
            </button>
          </div>

          <div className="gold-card rounded-2xl p-4 space-y-2.5">
            <h4 className="text-[12.5px] font-bold text-[#fce597] uppercase tracking-wider">
              Admin Uploaded Tracks ({adminTracks.length})
            </h4>
            {adminTracks.length === 0 ? (
              <p className="text-[12px] text-[#cbb47d]">
                No custom tracks uploaded yet. Upload one above to make it selectable for users.
              </p>
            ) : (
              <div className="space-y-2">
                {adminTracks.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl bg-[#081d3f] border border-[#f5cf6e]/40 p-2.5 flex items-center gap-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => togglePreview(t.id, t.url)}
                      className="w-9 h-9 rounded-full gold-btn flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      {previewingId === t.id ? (
                        <Pause className="w-4 h-4 fill-[#160e02]" />
                      ) : (
                        <Play className="w-4 h-4 fill-[#160e02] ml-0.5" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-bold text-white truncate">★ {t.name}</div>
                      <div className="text-[10.5px] text-[#d5be87]">Added {t.addedAt}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (previewingId === t.id) {
                          runwayAudio.stop();
                          setPreviewingId(null);
                        }
                        onDeleteAdminTrack(t.id);
                        onToast(`Deleted "${t.name}".`);
                      }}
                      aria-label={`Delete ${t.name}`}
                      className="w-9 h-9 rounded-full border border-red-500/45 bg-red-950/40 text-red-200 flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="gold-card rounded-2xl p-4 space-y-2">
            <h4 className="text-[12.5px] font-bold text-[#fce597] uppercase tracking-wider">
              Built-in Curated Library ({RUNWAY_TRACKS.length})
            </h4>
            {RUNWAY_TRACKS.map((t) => (
              <div
                key={t.id}
                className="rounded-xl bg-[#081c3a] border border-[#f3c861]/25 p-2.5 flex items-center gap-2.5"
              >
                <button
                  type="button"
                  onClick={() => togglePreview(t.id)}
                  className="w-9 h-9 rounded-full gold-outline-btn flex items-center justify-center shrink-0 cursor-pointer"
                >
                  {previewingId === t.id ? (
                    <Pause className="w-4 h-4 text-[#f5cf6e]" />
                  ) : (
                    <Disc3 className="w-4 h-4 text-[#f5cf6e]" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="text-[12.5px] font-bold text-white truncate">{t.title}</div>
                  <div className="text-[10.5px] text-[#d5be87]">
                    {t.mood} · {t.bpm} BPM
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===== TAB 4: CATEGORY FEES & AWARDS CONFIG ===== */}
      {tab === 'config' && (
        <div className="px-3.5 pb-4 space-y-4 flex-1">
          {/* Registration Fees per Category */}
          <div className="gold-card-glow rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2">
              <IndianRupee className="w-5 h-5 text-[#f5cf6e]" />
              <h3 className="text-[15px] font-bold text-[#ffe99e]">
                Category Registration Fees (Live on Form)
              </h3>
            </div>
            <p className="text-[12px] text-[#e7d4a2]">
              Set custom registration fee amounts (₹) per category. Changes reflect immediately on
              the Registration Form.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FEE_CATEGORIES.map((cat) => (
                <label
                  key={cat}
                  className="rounded-xl bg-[#071a38] border border-[#f3c861]/40 px-3.5 py-2.5 flex items-center justify-between gap-3"
                >
                  <span className="text-[13px] font-bold text-white">{cat}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#f5cf6e] font-bold">₹</span>
                    <input
                      type="number"
                      min={0}
                      step={50}
                      value={registrationFees[cat] ?? 1000}
                      onChange={(e) => {
                        const val = Math.max(0, Number(e.target.value) || 0);
                        onUpdateFee(cat, val);
                      }}
                      className="w-24 rounded-lg bg-[#0a2248] border border-[#f3c861]/45 px-2.5 py-1.5 text-right text-[13px] font-bold text-white tabular-nums focus:outline-none focus:border-[#fff0ba]"
                    />
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Award Categories & Prizes Editor */}
          <div className="gold-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-[#f5cf6e]" />
                <h3 className="text-[15px] font-bold text-[#ffe99e]">
                  Award Categories &amp; Prizes ({awards.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={handleAddAwardCategory}
                className="gold-btn rounded-full px-3.5 py-1.5 text-[11.5px] font-extrabold inline-flex items-center gap-1 cursor-pointer active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Award
              </button>
            </div>

            <div className="space-y-3">
              {awards.map((award, idx) => (
                <div
                  key={award.id}
                  className="rounded-xl bg-[#071a38] border border-[#f3c861]/35 p-3 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#fce597] uppercase tracking-wider">
                      Award #{idx + 1}
                    </span>
                    {awards.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateAwards(awards.filter((a) => a.id !== award.id));
                          onToast('Award category removed.');
                        }}
                        className="text-[11px] text-red-300 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={award.title}
                      onChange={(e) => handleAwardFieldChange(award.id, 'title', e.target.value)}
                      placeholder="Full Award Title"
                      className="rounded-lg bg-[#0a2248] border border-[#f3c861]/40 px-3 py-2 text-[12.5px] font-semibold text-white focus:outline-none"
                    />
                    <input
                      type="text"
                      value={award.shortTitle}
                      onChange={(e) =>
                        handleAwardFieldChange(award.id, 'shortTitle', e.target.value)
                      }
                      placeholder="Tab Short Title"
                      className="rounded-lg bg-[#0a2248] border border-[#f3c861]/40 px-3 py-2 text-[12.5px] text-white focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <label className="block">
                      <span className="text-[10px] text-[#e7d4a2]">1st Prize</span>
                      <input
                        type="text"
                        value={award.firstPrize}
                        onChange={(e) =>
                          handleAwardFieldChange(award.id, 'firstPrize', e.target.value)
                        }
                        className="mt-0.5 w-full rounded-lg bg-[#0a2248] border border-[#f3c861]/40 px-2.5 py-1.5 text-[12px] font-bold text-[#ffe99e] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[10px] text-[#e7d4a2]">2nd Prize</span>
                      <input
                        type="text"
                        value={award.secondPrize}
                        onChange={(e) =>
                          handleAwardFieldChange(award.id, 'secondPrize', e.target.value)
                        }
                        className="mt-0.5 w-full rounded-lg bg-[#0a2248] border border-[#f3c861]/40 px-2.5 py-1.5 text-[12px] font-bold text-white focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[10px] text-[#e7d4a2]">3rd Prize</span>
                      <input
                        type="text"
                        value={award.thirdPrize}
                        onChange={(e) =>
                          handleAwardFieldChange(award.id, 'thirdPrize', e.target.value)
                        }
                        className="mt-0.5 w-full rounded-lg bg-[#0a2248] border border-[#f3c861]/40 px-2.5 py-1.5 text-[12px] font-bold text-white focus:outline-none"
                      />
                    </label>
                  </div>
                  <textarea
                    rows={2}
                    value={award.criteria}
                    onChange={(e) => handleAwardFieldChange(award.id, 'criteria', e.target.value)}
                    placeholder="Award judging criteria..."
                    className="w-full rounded-lg bg-[#0a2248] border border-[#f3c861]/40 px-3 py-2 text-[12px] text-[#f4e4bc] focus:outline-none resize-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===== TAB 5: REGISTRATIONS INBOX & PARTICIPANTS ===== */}
      {tab === 'registrations' && (
        <div className="px-3.5 pb-4 space-y-3 flex-1">
          <div className="gold-card rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <span className="text-[#e7d4a2]">
              Active Preview User:{' '}
              <strong className="text-[#ffe99e]">
                {currentUserParticipantId
                  ? participants.find((p) => p.id === currentUserParticipantId)?.name || 'Guest'
                  : 'Guest (Not Signed In)'}
              </strong>
            </span>
            <div className="flex items-center gap-1.5">
              {currentUserParticipantId && (
                <button
                  type="button"
                  onClick={() => {
                    onSetCurrentUser(null);
                    onToast('Switched to Guest view (certificates locked).');
                  }}
                  className="rounded-full border border-[#f3c861]/40 px-2.5 py-0.5 text-[10px] font-semibold text-[#e6eefc] hover:text-white cursor-pointer"
                >
                  Sign Out
                </button>
              )}
              <span className="gold-btn rounded-full px-2.5 py-0.5 text-[10px] font-extrabold">
                {registeredOnly.length} New Submissions
              </span>
            </div>
          </div>

          {participants.map((p) => {
            const isActiveUser = p.id === currentUserParticipantId;
            return (
              <div key={p.id} className="gold-card rounded-2xl p-3.5 flex items-start gap-3">
                <SafeImage
                  src={p.certificatePhoto || p.image}
                  alt={p.name}
                  className="w-15 h-18 rounded-xl object-cover object-top border border-[#f5cf6e]/65 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[14px] font-bold text-white truncate">{p.name}</span>
                    {p.isUserRegistered && (
                      <span className="gold-btn rounded-full px-2 py-0.5 text-[9px] font-extrabold">
                        NEW SUBMISSION
                      </span>
                    )}
                  </div>
                  <div className="text-[11.5px] text-[#ffe99e] mt-0.5">
                    {p.registrationCategory || p.category} · {p.city}
                    {p.feePaid ? ` · Paid ₹${p.feePaid.toLocaleString('en-IN')} (${p.paymentMethod})` : ''}
                  </div>
                  <div className="text-[11px] text-[#d5be87] mt-0.5 break-all">
                    {p.email}
                    {p.phone ? ` · ${p.phone}` : ''}
                    {p.gallery ? ` · ${p.gallery.length} photos` : ''}
                  </div>
                  <div className="text-[10.5px] text-[#c7d7f0] mt-0.5 tabular-nums">
                    ID: {p.certId} · {p.certificateIssued ? '✅ Cert Issued' : '🔒 Pending Approval'}
                    {p.registeredAt ? ` · ${p.registeredAt}` : ''}
                  </div>

                  {p.categoryDetails && Object.keys(p.categoryDetails).length > 0 && (
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[10.5px]">
                      {Object.entries(p.categoryDetails).map(([k, v]) => (
                        <div
                          key={k}
                          className="rounded-lg bg-[#071a38] border border-[#f3c861]/25 px-2.5 py-1 text-[#e6eefc] truncate"
                        >
                          <span className="text-[#fce597] font-semibold">{k}:</span> {v}
                        </div>
                      ))}
                    </div>
                  )}

                  {p.videoUrl && (
                    <div className="mt-2 flex items-center gap-2.5 rounded-xl bg-[#071a38] border border-[#f5cf6e]/40 p-2">
                      <video
                        src={p.videoUrl}
                        controls
                        playsInline
                        className="w-16 aspect-[9/16] rounded-lg bg-black object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-[#ffe99e]">
                          Uploaded Audition Video
                        </div>
                        <div className="text-[10px] text-[#c7d7f0] truncate">
                          {p.videoName || 'Participant Video'}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedId(p.id);
                        setTab('certificates');
                      }}
                      className="px-3 py-1 rounded-full gold-outline-btn text-[10.5px] font-bold cursor-pointer"
                    >
                      Edit / Issue Cert
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSetCurrentUser(p.id);
                        onToast(`Switched preview user to ${p.name}`);
                      }}
                      className={`px-3 py-1 rounded-full text-[10.5px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                        isActiveUser ? 'gold-btn' : 'border border-[#f3c861]/35 text-[#e7d4a2]'
                      }`}
                    >
                      <UserCheck className="w-3 h-3" />
                      {isActiveUser ? 'Active User' : 'Preview As'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <BottomNav active="home" onNavigate={onNavigate} />
    </div>
  );
}
