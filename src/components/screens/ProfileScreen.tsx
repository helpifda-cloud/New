import React, { useRef, useState } from 'react';
import {
  Award,
  Check,
  Film,
  Heart,
  ImagePlus,
  Lock,
  Mail,
  MapPin,
  Ruler,
  Share2,
  Star,
  Trash2,
  Upload,
  User,
  Video,
  X,
} from 'lucide-react';
import type { Participant, ProfileFrameId, ScreenId } from '../../data/coutureData';
import { extractVideoMeta } from '../../utils/videoStore';
import { SafeImage, ScreenHeader } from '../CoutureChrome';
import { ProfilePhotoFrame } from '../ProfilePhotoFrame';

interface ProfileScreenProps {
  participant: Participant;
  isOwnProfile: boolean;
  activeFrameId: ProfileFrameId;
  customFramePng?: string | null;
  liked: boolean;
  voted: boolean;
  unreadCount: number;
  onBack: () => void;
  onToggleLike: (id: string) => void;
  onVote: (id: string) => void;
  onShare: (participant: Participant) => void;
  onOpenCertificate: (participant: Participant) => void;
  onOpenPhoto: (image: string, title: string) => void;
  onUpdateGallery?: (participantId: string, gallery: string[]) => void;
  onUpdateVideo?: (participantId: string, file: File | null, videoUrl?: string, videoName?: string) => Promise<void>;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
}

export function ProfileScreen({
  participant,
  isOwnProfile,
  activeFrameId,
  customFramePng,
  liked,
  voted,
  unreadCount,
  onBack,
  onToggleLike,
  onVote,
  onShare,
  onOpenCertificate,
  onOpenPhoto,
  onUpdateGallery,
  onUpdateVideo,
  onOpenNotifications,
}: ProfileScreenProps) {
  const [pulseVote, setPulseVote] = useState(false);
  const [videoBusy, setVideoBusy] = useState(false);
  const galleryUploadRef = useRef<HTMLInputElement | null>(null);
  const videoUploadRef = useRef<HTMLInputElement | null>(null);

  const heroImage =
    participant.id === 'selina' ? '/assets/extracted/profile-selina-hero.jpg' : participant.image;

  const handleVote = () => {
    onVote(participant.id);
    setPulseVote(true);
    setTimeout(() => setPulseVote(false), 380);
  };

  const handleGalleryAdd = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!onUpdateGallery) return;
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    const current = participant.gallery || [];
    const remaining = Math.max(0, 4 - current.length);
    if (remaining === 0) return;

    const nextImages: string[] = [];
    for (const file of files.slice(0, remaining)) {
      if (!file.type.startsWith('image/') || file.size > 4 * 1024 * 1024) continue;
      const dataUrl = await new Promise<string | null>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
      });
      if (dataUrl) nextImages.push(dataUrl);
    }

    if (nextImages.length > 0) {
      onUpdateGallery(participant.id, [...current, ...nextImages].slice(0, 4));
    }
  };

  const handleRemoveGallery = (index: number) => {
    if (!onUpdateGallery || participant.gallery.length <= 1) return;
    onUpdateGallery(
      participant.id,
      participant.gallery.filter((_, idx) => idx !== index),
    );
  };

  const handleVideoFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !onUpdateVideo) return;
    if (!file.type.startsWith('video/') || file.size > 60 * 1024 * 1024) return;
    setVideoBusy(true);
    try {
      const meta = await extractVideoMeta(file);
      await onUpdateVideo(participant.id, file, meta.objectUrl, file.name);
    } finally {
      setVideoBusy(false);
    }
  };

  const categoryDetailEntries = Object.entries(participant.categoryDetails || {}).filter(
    ([, v]) => Boolean(v && v.trim()),
  );

  return (
    <div className="min-h-full flex flex-col luxury-stage-bg gold-ribbon-wave screen-enter">
      <input
        ref={galleryUploadRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleGalleryAdd}
        className="hidden"
      />
      <input
        ref={videoUploadRef}
        type="file"
        accept="video/mp4,video/webm,video/quicktime,video/*"
        onChange={handleVideoFileSelect}
        className="hidden"
      />

      <ScreenHeader
        mode="back"
        compactBrand={true}
        unreadCount={unreadCount}
        onMenu={() => {}}
        onBack={onBack}
        onOpenNotifications={onOpenNotifications}
      />

      {/* Section Title */}
      <div className="flex items-center justify-center gap-2.5 px-4 pt-2 pb-4">
        <div className="h-[1px] w-8 sm:w-10 bg-gradient-to-r from-transparent to-[#f3c861]" />
        <div className="w-1.5 h-1.5 rotate-45 bg-[#f5cf6e]" />
        <h1
          className="gold-text text-[20px] sm:text-[25px] font-bold tracking-[0.04em] whitespace-nowrap"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Participant Profile
        </h1>
        <div className="w-1.5 h-1.5 rotate-45 bg-[#f5cf6e]" />
        <div className="h-[1px] w-8 sm:w-10 bg-gradient-to-l from-transparent to-[#f3c861]" />
      </div>

      {/* Main Framed Portrait + Details */}
      <div className="px-4 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-5 items-center">
        <div className="sm:col-span-6 flex justify-center pt-1 pb-2">
          <button
            type="button"
            onClick={() => onOpenPhoto(heroImage, participant.name)}
            className="w-full max-w-[238px] sm:max-w-[258px] h-[284px] sm:h-[308px] cursor-pointer active:scale-[0.98] transition-transform"
          >
            <ProfilePhotoFrame
              src={heroImage}
              alt={participant.name}
              frameId={activeFrameId}
              customFramePng={customFramePng}
              className="w-full h-full"
            />
          </button>
        </div>

        <div className="sm:col-span-6 flex flex-col items-center sm:items-start text-center sm:text-left">
          <h2 className="text-[28px] sm:text-[32px] font-bold text-[#fff8ea] leading-[1.1] font-serif">
            {participant.name}
          </h2>
          <div className="w-full max-w-[260px] sm:max-w-none flex items-center gap-1.5 my-2">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-[#f3c861] to-[#f3c861]/30" />
            <div className="w-2.5 h-2.5 rotate-45 border border-[#f5cf6e] bg-[#092042]" />
            <div className="flex-1 h-[1px] bg-gradient-to-l from-[#f3c861] to-[#f3c861]/30" />
          </div>

          <span className="inline-block px-5 py-1.5 rounded-full gold-outline-btn text-[12.5px] font-semibold text-[#fce597] mb-3">
            {participant.registrationCategory || participant.category}
          </span>

          <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-3 gap-y-2.5 text-[13px] text-[#fff2d4] w-full gold-card sm:bg-transparent sm:border-0 sm:shadow-none rounded-2xl p-3.5 sm:p-0 text-left">
            <li className="flex items-center gap-2 min-w-0">
              <User className="w-4 h-4 text-[#f5cf6e] shrink-0" />
              <span className="tabular-nums truncate">Age: {participant.age}</span>
            </li>
            <li className="flex items-center gap-2 min-w-0">
              <Ruler className="w-4 h-4 text-[#f5cf6e] shrink-0" />
              <span className="tabular-nums truncate">Height: {participant.height}</span>
            </li>
            <li className="flex items-center gap-2 min-w-0 col-span-2 sm:col-span-1">
              <MapPin className="w-4 h-4 text-[#f5cf6e] shrink-0" />
              <span className="break-words">{participant.city}</span>
            </li>
            <li className="flex items-center gap-2 min-w-0 col-span-2 sm:col-span-1">
              <Mail className="w-4 h-4 text-[#f5cf6e] shrink-0" />
              <span className="break-all">{participant.email}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Category-specific submitted highlights (if registered with dynamic fields) */}
      {categoryDetailEntries.length > 0 && (
        <div className="px-4 mt-4">
          <div className="gold-card rounded-2xl p-3.5 grid grid-cols-2 gap-2 text-[12px]">
            {categoryDetailEntries.map(([k, v]) => (
              <div key={k} className="rounded-xl bg-[#071a38] border border-[#f3c861]/25 px-3 py-2 min-w-0">
                <div className="text-[10px] text-[#e7d4a2] truncate">{k}</div>
                <div className="text-[12px] font-bold text-white truncate mt-0.5">{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quote */}
      <div className="px-5 pt-4 pb-3 text-center">
        <p className="text-[13.5px] italic text-[#fceec4] font-serif leading-relaxed">
          <span className="text-[#f5cf6e] text-xl font-bold mr-1">&ldquo;</span>
          {participant.quote}
          <span className="text-[#f5cf6e] text-xl font-bold ml-1">&rdquo;</span>
        </p>
      </div>

      {/* About Me Card */}
      <div className="px-4 relative mt-2">
        <div className="relative gold-card rounded-[24px] pt-7 pb-4 px-4 sm:px-5 text-center">
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-6 py-1 rounded-full gold-outline-btn text-[14px] font-bold text-[#fce597] font-serif whitespace-nowrap">
            About Me
          </span>
          <p className="text-[13.5px] sm:text-[14px] text-[#fff6df] leading-relaxed">
            {participant.about}
          </p>

          {isOwnProfile && participant.certificateIssued && (
            <button
              type="button"
              onClick={() => onOpenCertificate(participant)}
              className="mt-3.5 min-h-[42px] px-4 rounded-full border border-[#f3c861]/55 bg-[#f3c861]/12 inline-flex items-center justify-center gap-2 text-[12.5px] font-semibold text-[#ffe99e] hover:text-white active:scale-[0.98] cursor-pointer"
            >
              <Award className="w-4 h-4 shrink-0" />
              <span>View My Certificate ({participant.certId})</span>
            </button>
          )}

          {isOwnProfile && !participant.certificateIssued && (
            <div className="mt-3.5 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#f3c861]/30 bg-[#071a38] px-4 py-2 text-[11.5px] font-medium text-[#d0def5]">
              <Lock className="w-3.5 h-3.5 text-[#f5cf6e] shrink-0" />
              <span>Your certificate is pending Admin issue</span>
            </div>
          )}
        </div>
      </div>

      {/* Showcase / Audition Video Section (Always visible if uploaded OR if own profile) */}
      {(participant.videoUrl || (isOwnProfile && onUpdateVideo)) && (
        <div className="px-4 mt-5">
          <div className="flex items-center justify-center gap-2.5 mb-3 flex-wrap">
            <span className="px-6 py-1 rounded-full gold-outline-btn text-[14px] font-bold text-[#fce597] font-serif inline-flex items-center gap-1.5">
              <Film className="w-4 h-4 text-[#f5cf6e]" />
              Runway / Talent Video
            </span>
            {isOwnProfile && onUpdateVideo && (
              <button
                type="button"
                onClick={() => videoUploadRef.current?.click()}
                disabled={videoBusy}
                className="gold-btn rounded-full px-3.5 py-1.5 text-[11.5px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 disabled:opacity-60"
              >
                <Upload className="w-3.5 h-3.5" />
                {videoBusy ? 'Loading...' : participant.videoUrl ? 'Replace Video' : 'Upload Video'}
              </button>
            )}
          </div>

          {participant.videoUrl ? (
            <div className="gold-card rounded-2xl p-3 flex flex-col items-center gap-2">
              <video
                src={participant.videoUrl}
                controls
                playsInline
                className="w-full max-w-[260px] aspect-[9/16] rounded-xl bg-black border border-[#f5cf6e]/65 object-cover"
              />
              <div className="flex items-center justify-between gap-2 w-full max-w-[260px]">
                <span className="text-[11px] text-[#e7d4a2] truncate">
                  {participant.videoName || 'Uploaded Video Reel'}
                </span>
                {isOwnProfile && onUpdateVideo && (
                  <button
                    type="button"
                    onClick={() => void onUpdateVideo(participant.id, null)}
                    className="rounded-full border border-red-500/50 bg-red-950/40 px-2.5 py-1 text-[10.5px] text-red-200 inline-flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3 h-3" />
                    Remove
                  </button>
                )}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => videoUploadRef.current?.click()}
              className="w-full gold-card rounded-2xl py-6 px-4 border-dashed border-[#f5cf6e]/60 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#fff0ba]"
            >
              <Video className="w-7 h-7 text-[#f5cf6e]" />
              <span className="text-[12.5px] font-bold text-white">
                Add Your 9:16 Runway or Audition Video
              </span>
              <span className="text-[11px] text-[#e7d4a2]">MP4 / MOV / WEBM · Max 60 MB</span>
            </button>
          )}
        </div>
      )}

      {/* Portfolio Gallery (Supports 3-4 Photos + Own Profile Photo Adder) */}
      <div className="px-4 mt-5 pb-4">
        <div className="flex items-center justify-center gap-2.5 mb-3 flex-wrap">
          <span className="px-7 py-1 rounded-full gold-outline-btn text-[14px] font-bold text-[#fce597] font-serif">
            Gallery ({participant.gallery.length}/4)
          </span>
          {isOwnProfile && onUpdateGallery && participant.gallery.length < 4 && (
            <button
              type="button"
              onClick={() => galleryUploadRef.current?.click()}
              className="gold-btn rounded-full px-3.5 py-1.5 text-[11.5px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              Add Photos
            </button>
          )}
        </div>

        <div
          className={`grid gap-2.5 ${
            participant.gallery.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'
          }`}
        >
          {participant.gallery.map((img, i) => (
            <div
              key={`${participant.id}-gal-${i}`}
              className="relative gold-card rounded-[14px] overflow-hidden aspect-[3/4] group"
            >
              <button
                type="button"
                onClick={() => onOpenPhoto(img, `${participant.name} — Look ${i + 1}`)}
                className="w-full h-full cursor-pointer active:scale-[0.97] transition-transform block"
              >
                <SafeImage
                  src={img}
                  alt={`${participant.name} gallery ${i + 1}`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </button>
              {isOwnProfile && onUpdateGallery && participant.gallery.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveGallery(i)}
                  aria-label={`Remove gallery photo ${i + 1}`}
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/80 border border-red-400/70 text-red-200 flex items-center justify-center cursor-pointer z-10"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Spacer for fixed bottom action bar on mobile */}
      <div className="h-[84px] lg:h-0 shrink-0" aria-hidden="true" />

      {/* Bottom 3 Action Pills: Like · Vote · Share */}
      <div className="fixed lg:sticky bottom-0 left-0 right-0 z-30 bg-[#061630]/96 backdrop-blur-xl border-t border-[#f3c861]/40 px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:mt-auto">
        <div className="max-w-[540px] mx-auto grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => onToggleLike(participant.id)}
            className={`min-h-[46px] rounded-full px-3 flex items-center justify-center gap-1.5 text-[13.5px] font-bold cursor-pointer active:scale-[0.97] transition-all ${
              liked ? 'gold-btn' : 'gold-outline-btn'
            }`}
          >
            <Heart
              className={`w-4.5 h-4.5 ${liked ? 'fill-[#160e02]' : 'fill-[#fce597] text-[#fce597]'}`}
            />
            <span>{liked ? 'Liked' : 'Like'}</span>
          </button>

          <button
            type="button"
            onClick={handleVote}
            className={`min-h-[46px] rounded-full px-3 flex items-center justify-center gap-1.5 text-[13.5px] font-bold cursor-pointer active:scale-[0.97] transition-all ${
              voted ? 'gold-btn gold-shimmer-cta' : 'gold-outline-btn'
            } ${pulseVote ? 'scale-105' : ''}`}
          >
            {voted ? (
              <>
                <Check className="w-4.5 h-4.5" strokeWidth={2.8} />
                <span>Voted</span>
              </>
            ) : (
              <>
                <Star className="w-4.5 h-4.5 fill-[#fce597] text-[#fce597]" />
                <span>Vote</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onShare(participant)}
            className="min-h-[46px] gold-outline-btn rounded-full px-3 flex items-center justify-center gap-1.5 text-[13.5px] font-bold cursor-pointer active:scale-[0.97] transition-transform"
          >
            <Share2 className="w-4.5 h-4.5 text-[#fce597]" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}
