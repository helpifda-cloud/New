import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Disc3,
  Frame,
  Lock,
  Music2,
  Pause,
  Play,
  ShieldCheck,
  Trash2,
  Unlock,
  Upload,
  UserCheck,
  Users,
} from 'lucide-react';
import type {
  AdminMusicTrack,
  Participant,
  ParticipantCategory,
  ProfileFrameId,
  ScreenId,
} from '../../data/coutureData';
import { RUNWAY_TRACKS, runwayAudio } from '../../utils/runwayAudio';
import { BottomNav, SafeImage, ScreenHeader } from '../CoutureChrome';
import { CertificateDocument } from '../CertificateDocument';
import { PROFILE_FRAME_PRESETS, ProfilePhotoFrame } from '../ProfilePhotoFrame';

type AdminTab = 'certificates' | 'frames' | 'music' | 'registrations';

interface AdminPanelScreenProps {
  participants: Participant[];
  currentUserParticipantId: string | null;
  activeFrameId: ProfileFrameId;
  customFramePng: string | null;
  adminTracks: AdminMusicTrack[];
  unreadCount: number;
  onOpenMenu: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
  onUpdateParticipant: (id: string, patch: Partial<Participant>) => void;
  onSetCurrentUser: (id: string | null) => void;
  onSelectFrame: (frameId: ProfileFrameId) => void;
  onUploadCustomFrame: (dataUrl: string | null) => void;
  onAddAdminTrack: (track: AdminMusicTrack) => void;
  onDeleteAdminTrack: (id: string) => void;
  onToast: (msg: string) => void;
}

export function AdminPanelScreen({
  participants,
  currentUserParticipantId,
  activeFrameId,
  customFramePng,
  adminTracks,
  unreadCount,
  onOpenMenu,
  onNavigate,
  onOpenNotifications,
  onUpdateParticipant,
  onSetCurrentUser,
  onSelectFrame,
  onUploadCustomFrame,
  onAddAdminTrack,
  onDeleteAdminTrack,
  onToast,
}: AdminPanelScreenProps) {
  const [tab, setTab] = useState<AdminTab>('certificates');
  const [selectedId, setSelectedId] = useState<string>(participants[0]?.id || 'selina');
  const [trackTitle, setTrackTitle] = useState('');
  const [previewingId, setPreviewingId] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const certPhotoRef = useRef<HTMLInputElement | null>(null);
  const framePngRef = useRef<HTMLInputElement | null>(null);
  const audioUploadRef = useRef<HTMLInputElement | null>(null);

  const selected = participants.find((p) => p.id === selectedId) || participants[0];

  useEffect(() => {
    return () => {
      runwayAudio.stop();
    };
  }, []);

  const handleCertPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selected) return;
    if (!file.type.startsWith('image/')) {
      onToast('Please choose a valid image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateParticipant(selected.id, { certificatePhoto: reader.result });
        onToast(`Updated certificate photo for ${selected.name}!`);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleFramePngUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onToast('Please select a PNG or transparent image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadCustomFrame(reader.result);
        onSelectFrame('custom-png');
        onToast('Custom PNG profile frame applied!');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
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
    e.target.value = '';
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
            <h1 className="gold-text text-[22px] font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              Admin Panel Locked
            </h1>
            <p className="text-[12.5px] text-[#e7d4a2]">
              Enter Admin PIN (demo: <strong className="text-[#ffe99e]">2026</strong>) to manage certificates, frames, and music.
            </p>
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter PIN (2026)"
              className="w-full rounded-xl bg-[#071a38] border border-[#f3c861]/55 px-4 py-2.5 text-center text-white tracking-[0.25em] focus:outline-none focus:border-[#fff0ba]"
            />
            {pinError && <p className="text-[12px] text-red-300">{pinError}</p>}
            <button
              type="submit"
              className="w-full min-h-[44px] gold-btn rounded-full py-2.5 font-extrabold text-[13.5px] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
              Unlock Admin Panel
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
            Control certificates, profile PNG frames &amp; video music uploads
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
            { id: 'certificates' as AdminTab, label: 'Certificates', icon: Award },
            { id: 'frames' as AdminTab, label: 'Profile Frames', icon: Frame },
            { id: 'music' as AdminTab, label: 'Music Upload', icon: Music2 },
            { id: 'registrations' as AdminTab, label: `Users (${participants.length})`, icon: Users },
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

          {/* Exact Live Certificate Preview */}
          <CertificateDocument
            name={selected.name}
            category={selected.category}
            location={selected.certificateLocation || selected.city || 'New Delhi, India'}
            certId={selected.certId}
            photoUrl={selected.certificatePhoto || selected.image}
          />

          {/* Issue / Revoke + Edit Form */}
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
                Test as {selected.name.split(' ')[0]} →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== TAB 2: PROFILE PHOTO FRAMES (BUILT-IN + CUSTOM PNG UPLOAD) ===== */}
      {tab === 'frames' && (
        <div className="px-3.5 pb-4 space-y-4 flex-1">
          <div className="gold-card-glow rounded-[24px] p-5 flex flex-col items-center text-center">
            <span className="text-[11px] font-bold text-[#fce597] uppercase tracking-wider mb-4">
              Live Profile Frame Preview
            </span>
            <div className="w-[210px] h-[250px] pt-2">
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
              Upload Custom Transparent PNG Frame
            </h3>
            <p className="text-[12px] text-[#e7d4a2] leading-snug">
              Upload any custom gold/ornate PNG frame with a transparent center. It will immediately overlay on every participant profile portrait.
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
                    onSelectFrame('royal-baroque');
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

      {/* ===== TAB 3: MUSIC UPLOAD STUDIO (ADMIN ONLY) ===== */}
      {tab === 'music' && (
        <div className="px-3.5 pb-4 space-y-3.5 flex-1">
          <div className="gold-card-glow rounded-2xl p-4 space-y-3">
            <h3 className="text-[14.5px] font-bold text-[#ffe99e] flex items-center gap-2">
              <Music2 className="w-4.5 h-4.5 text-[#f5cf6e]" />
              Upload Runway Soundtrack (Admin Only)
            </h3>
            <p className="text-[12px] text-[#e7d4a2] leading-snug">
              Only Admins can upload MP3 / WAV / M4A audio files. Users can only select &amp; play tracks inside the vertical 9:16 Videos player.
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

          {/* Admin Uploaded Tracks */}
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

          {/* Built-in Runway Library */}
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
                  <div className="text-[10.5px] text-[#d5be87]">{t.mood} · {t.bpm} BPM</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===== TAB 4: PARTICIPANTS & NEW REGISTRATIONS ===== */}
      {tab === 'registrations' && (
        <div className="px-3.5 pb-4 space-y-3 flex-1">
          <div className="gold-card rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <span className="text-[#e7d4a2]">
              Active Logged-in User:{' '}
              <strong className="text-[#ffe99e]">
                {currentUserParticipantId
                  ? participants.find((p) => p.id === currentUserParticipantId)?.name || 'Guest (Not Registered)'
                  : 'Guest (Not Registered)'}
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
                {registeredOnly.length} New
              </span>
            </div>
          </div>

          {participants.map((p) => {
            const isActiveUser = p.id === currentUserParticipantId;
            return (
              <div key={p.id} className="gold-card rounded-2xl p-3 flex items-center gap-3">
                <SafeImage
                  src={p.certificatePhoto || p.image}
                  alt={p.name}
                  className="w-14 h-16 rounded-xl object-cover object-top border border-[#f5cf6e]/65 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[13.5px] font-bold text-white truncate">{p.name}</span>
                    {p.isUserRegistered && (
                      <span className="gold-btn rounded-full px-2 py-0.5 text-[9px] font-extrabold">
                        NEW
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-[#e7d4a2] truncate">
                    {p.category} · {p.city}
                  </div>
                  <div className="text-[10.5px] text-[#d5be87] truncate tabular-nums">
                    {p.certId} · {p.certificateIssued ? '✅ Cert Issued' : '🔒 Pending'}
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1.5">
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
