import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Clapperboard,
  Disc3,
  Eye,
  Film,
  Music2,
  Pause,
  Play,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  Upload,
  Video,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { VIDEOS, type AdminMusicTrack, type ScreenId, type VideoItem } from '../../data/coutureData';
import { RUNWAY_TRACKS, runwayAudio, type RunwayTrack } from '../../utils/runwayAudio';
import { extractVideoMeta } from '../../utils/videoStore';
import { BottomNav, SafeImage, ScreenHeader } from '../CoutureChrome';

interface VideosScreenProps {
  unreadCount: number;
  adminTracks: AdminMusicTrack[];
  uploadedVideos: VideoItem[];
  onUploadVideo: (file: File, meta: { title: string; category: VideoItem['category']; description: string; thumbnail: string; duration: string; objectUrl: string }) => Promise<void>;
  onDeleteUploadedVideo: (id: string) => void;
  onOpenMenu: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
  onToast: (msg: string) => void;
}

const TABS: {
  id: 'All Videos' | VideoItem['category'];
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'All Videos', label: 'All Reels', icon: Clapperboard },
  { id: 'Fashion Show', label: 'Fashion Show', icon: Sparkles },
  { id: 'Event Highlights', label: 'Highlights', icon: Trophy },
  { id: 'Behind The Scenes', label: 'Backstage', icon: Star },
];

export function VideosScreen({
  unreadCount,
  adminTracks,
  uploadedVideos,
  onUploadVideo,
  onDeleteUploadedVideo,
  onOpenMenu,
  onNavigate,
  onOpenNotifications,
  onToast,
}: VideosScreenProps) {
  const [activeTab, setActiveTab] = useState<'All Videos' | VideoItem['category']>('All Videos');
  const [playing, setPlaying] = useState<VideoItem | null>(null);
  const [isPlayingMedia, setIsPlayingMedia] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTimeLabel, setCurrentTimeLabel] = useState('00:00');
  const [showCenterIcon, setShowCenterIcon] = useState(false);
  const [musicSheetOpen, setMusicSheetOpen] = useState(false);

  // User Video Upload Modal state
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState<VideoItem['category']>('Fashion Show');
  const [uploadDesc, setUploadDesc] = useState('');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadPreviewUrl, setUploadPreviewUrl] = useState('');
  const [uploadThumb, setUploadThumb] = useState('');
  const [uploadDuration, setUploadDuration] = useState('00:15');
  const [uploadBusy, setUploadBusy] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const uploadInputRef = useRef<HTMLInputElement | null>(null);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);

  // User-side Music Selector (Upload is strictly Admin-side only)
  const [selectedTrackId, setSelectedTrackId] = useState<string>(RUNWAY_TRACKS[0].id);
  const [isPreviewingMusic, setIsPreviewingMusic] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [isMuted, setIsMuted] = useState(false);

  const allVideos = useMemo(() => [...uploadedVideos, ...VIDEOS], [uploadedVideos]);
  const builtinTrack: RunwayTrack | undefined = RUNWAY_TRACKS.find((t) => t.id === selectedTrackId);
  const selectedAdminTrack: AdminMusicTrack | undefined = adminTracks.find(
    (t) => t.id === selectedTrackId,
  );

  const visible = useMemo(
    () => (activeTab === 'All Videos' ? allVideos : allVideos.filter((v) => v.category === activeTab)),
    [activeTab, allVideos],
  );

  useEffect(() => {
    return () => {
      runwayAudio.stop();
    };
  }, []);

  useEffect(() => {
    runwayAudio.setVolume(isMuted ? 0 : volume);
    if (activeVideoRef.current) {
      activeVideoRef.current.muted = isMuted || selectedTrackId !== 'none';
      activeVideoRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted, selectedTrackId, playing]);

  // Simulated timeline for static built-in reel previews (real <video> uses onTimeUpdate)
  useEffect(() => {
    if (!playing || !isPlayingMedia || playing.videoUrl) return;
    const id = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.55));
    }, 250);
    return () => window.clearInterval(id);
  }, [playing, isPlayingMedia]);

  const startMusic = (trackId: string) => {
    if (trackId === 'none') {
      runwayAudio.stop();
      return;
    }
    const adminFound = adminTracks.find((t) => t.id === trackId);
    if (adminFound) {
      runwayAudio.playCustomUrl(adminFound.url);
      return;
    }
    const found = RUNWAY_TRACKS.find((t) => t.id === trackId);
    if (found) runwayAudio.playTrack(found);
  };

  const handleSelectTrack = (trackId: string) => {
    setSelectedTrackId(trackId);
    if (trackId === 'none') {
      runwayAudio.stop();
      setIsPreviewingMusic(false);
      return;
    }
    if ((playing && isPlayingMedia) || isPreviewingMusic) {
      startMusic(trackId);
    }
  };

  const handleToggleMusicBar = () => {
    if (isPreviewingMusic) {
      runwayAudio.stop();
      setIsPreviewingMusic(false);
    } else {
      if (selectedTrackId === 'none') {
        const nextId = adminTracks[0]?.id || RUNWAY_TRACKS[0].id;
        setSelectedTrackId(nextId);
        startMusic(nextId);
      } else {
        startMusic(selectedTrackId);
      }
      setIsPreviewingMusic(true);
    }
  };

  const handleOpenVideo = (vid: VideoItem) => {
    setPlaying(vid);
    setProgress(0);
    setCurrentTimeLabel('00:00');
    setIsPlayingMedia(true);
    setIsPreviewingMusic(false);
    setMusicSheetOpen(false);
    setShowCenterIcon(false);
    // For uploaded videos with original audio, default to video's own sound
    if (vid.videoUrl) {
      setSelectedTrackId('none');
      runwayAudio.stop();
    } else if (selectedTrackId !== 'none') {
      startMusic(selectedTrackId);
    }
  };

  const handleCloseVideo = () => {
    if (activeVideoRef.current) {
      activeVideoRef.current.pause();
    }
    setPlaying(null);
    setIsPlayingMedia(false);
    setMusicSheetOpen(false);
    runwayAudio.stop();
    setIsPreviewingMusic(false);
  };

  const handleToggleModalPlay = () => {
    setShowCenterIcon(true);
    window.setTimeout(() => setShowCenterIcon(false), 750);
    const vidEl = activeVideoRef.current;
    if (isPlayingMedia) {
      setIsPlayingMedia(false);
      if (vidEl) vidEl.pause();
      runwayAudio.stop();
    } else {
      setIsPlayingMedia(true);
      if (vidEl) {
        void vidEl.play().catch(() => {});
      }
      if (selectedTrackId !== 'none') {
        startMusic(selectedTrackId);
      }
    }
  };

  const handleScrub = (val: number) => {
    setProgress(val);
    const vidEl = activeVideoRef.current;
    if (vidEl && Number.isFinite(vidEl.duration) && vidEl.duration > 0) {
      vidEl.currentTime = (val / 100) * vidEl.duration;
    }
  };

  const handlePickUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setUploadError('Please choose a valid video file (MP4, MOV, or WEBM).');
      return;
    }
    if (file.size > 60 * 1024 * 1024) {
      setUploadError('Video file must be under 60 MB.');
      return;
    }
    setUploadBusy(true);
    setUploadError('');
    try {
      const meta = await extractVideoMeta(file);
      if (uploadPreviewUrl) URL.revokeObjectURL(uploadPreviewUrl);
      setUploadFile(file);
      setUploadPreviewUrl(meta.objectUrl);
      setUploadThumb(meta.thumbnail);
      setUploadDuration(meta.duration);
      if (!uploadTitle.trim()) {
        setUploadTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' '));
      }
    } catch {
      setUploadError('Unable to load this video. Try another MP4 or WEBM file.');
    } finally {
      setUploadBusy(false);
    }
  };

  const resetUploadModal = () => {
    setUploadOpen(false);
    setUploadTitle('');
    setUploadDesc('');
    setUploadFile(null);
    setUploadPreviewUrl('');
    setUploadThumb('');
    setUploadDuration('00:15');
    setUploadError('');
    setUploadBusy(false);
  };

  const handleSubmitUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile) {
      setUploadError('Please select a video file to upload.');
      return;
    }
    if (!uploadTitle.trim()) {
      setUploadError('Please enter a title for your reel.');
      return;
    }
    setUploadBusy(true);
    try {
      await onUploadVideo(uploadFile, {
        title: uploadTitle.trim(),
        category: uploadCategory,
        description:
          uploadDesc.trim() ||
          `Uploaded ${uploadCategory} vertical reel on COUTURE D'OR 2026.`,
        thumbnail: uploadThumb || '/assets/extracted/video-1.jpg',
        duration: uploadDuration,
        objectUrl: uploadPreviewUrl,
      });
      onToast('Video uploaded to COUTURE D\'OR Reels!');
      // Don't revoke uploadPreviewUrl since it's now active in the list
      setUploadOpen(false);
      setUploadTitle('');
      setUploadDesc('');
      setUploadFile(null);
      setUploadPreviewUrl('');
      setUploadThumb('');
      setUploadDuration('00:15');
      setUploadError('');
      setUploadBusy(false);
    } catch {
      setUploadError('Could not save video. Please try a smaller MP4 clip.');
      setUploadBusy(false);
    }
  };

  const selectedTrackLabel =
    selectedTrackId === 'none'
      ? playing?.videoUrl
        ? 'Original Video Sound'
        : 'Muted / Original'
      : selectedAdminTrack?.name || builtinTrack?.title || 'Golden Runway Beat';

  const audioActiveNow =
    isPreviewingMusic || (!!playing && isPlayingMedia && selectedTrackId !== 'none');

  return (
    <div className="min-h-full flex flex-col luxury-stage-bg gold-ribbon-wave screen-enter">
      <input
        ref={uploadInputRef}
        type="file"
        accept="video/mp4,video/webm,video/quicktime,video/*"
        onChange={handlePickUploadFile}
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

      {/* Videos Hero + Direct Video Upload Button */}
      <div className="relative px-4 pt-3 pb-2 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex-1 text-center sm:text-left">
          <div className="inline-flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-full gold-outline-btn flex items-center justify-center shrink-0">
              <Play className="w-5 h-5 text-[#f7cf6a] fill-[#f7cf6a] ml-0.5" />
            </div>
            <h1 className="gold-text-script text-[48px] sm:text-[56px] leading-[1.1] py-0.5 pr-2">
              Videos
            </h1>
          </div>
          <p className="text-[12.5px] italic text-[#fff2cc] font-serif">
            Vertical 9:16 Runway Reels — Watch &amp; Upload Your Video
          </p>
        </div>

        <button
          type="button"
          onClick={() => setUploadOpen(true)}
          className="gold-btn gold-shimmer-cta rounded-full px-5 min-h-[44px] text-[13px] font-extrabold inline-flex items-center gap-2 cursor-pointer active:scale-95 shrink-0"
        >
          <Upload className="w-4 h-4" />
          Upload Video
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="px-3.5 pb-2.5 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 min-w-max justify-start sm:justify-center sm:mx-auto">
          {TABS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`min-h-[40px] px-4 py-1.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-all active:scale-95 ${
                  isActive ? 'gold-btn' : 'gold-outline-btn text-[#fff2cc]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* User-Side Music Selector Bar (Select ONLY — Upload is in Admin Panel) */}
      <section className="px-3 pb-3">
        <div className="gold-card-glow rounded-[20px] p-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={handleToggleMusicBar}
                aria-label={isPreviewingMusic ? 'Pause soundtrack' : 'Preview soundtrack'}
                className="w-10 h-10 rounded-full gold-btn flex items-center justify-center shrink-0 cursor-pointer active:scale-95"
              >
                {isPreviewingMusic ? (
                  <Pause className="w-4.5 h-4.5 fill-[#160e02]" />
                ) : (
                  <Play className="w-4.5 h-4.5 fill-[#160e02] ml-0.5" />
                )}
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-[#f5cf6e]">
                  <Music2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Select Reel Music</span>
                  {audioActiveNow && (
                    <span className="inline-flex items-end gap-[2px] h-3 ml-1" aria-hidden="true">
                      <span className="w-[2.5px] bg-[#ffe599] eq-bar-1 rounded-full" />
                      <span className="w-[2.5px] bg-[#f5cf6e] eq-bar-2 rounded-full" />
                      <span className="w-[2.5px] bg-[#ffe599] eq-bar-3 rounded-full" />
                    </span>
                  )}
                </div>
                <p className="text-[12.5px] font-bold text-white truncate">{selectedTrackLabel}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Unmute music' : 'Mute music'}
              className="w-10 h-10 rounded-full gold-outline-btn flex items-center justify-center shrink-0 cursor-pointer active:scale-95"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-[#f5cf6e]" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#f5cf6e]" />
              )}
            </button>
          </div>

          {/* Horizontal Scrollable Music Track Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {adminTracks.map((track) => {
              const active = selectedTrackId === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleSelectTrack(track.id)}
                  className={`min-h-[34px] px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                    active
                      ? 'gold-btn'
                      : 'bg-[#0b2349] border border-[#f5cf6e]/60 text-[#ffe9a8]'
                  }`}
                >
                  <Disc3
                    className={`w-3.5 h-3.5 shrink-0 ${active && audioActiveNow ? 'animate-spin' : ''}`}
                  />
                  ★ {track.name}
                </button>
              );
            })}

            {RUNWAY_TRACKS.map((track) => {
              const active = selectedTrackId === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleSelectTrack(track.id)}
                  className={`min-h-[34px] px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                    active
                      ? 'gold-btn'
                      : 'bg-[#081c3a] border border-[#f3c861]/35 text-[#e6eefc] hover:border-[#f3c861]'
                  }`}
                >
                  <Disc3
                    className={`w-3.5 h-3.5 shrink-0 ${active && audioActiveNow ? 'animate-spin' : ''}`}
                  />
                  {track.title}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handleSelectTrack('none')}
              className={`min-h-[34px] px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                selectedTrackId === 'none'
                  ? 'gold-btn'
                  : 'bg-[#081c3a] border border-[#f3c861]/35 text-[#e6eefc]'
              }`}
            >
              <VolumeX className="w-3.5 h-3.5 shrink-0" />
              Original / Mute
            </button>
          </div>
        </div>
      </section>

      {/* Vertical 9:16 Reels Grid */}
      <div className="px-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5 flex-1 content-start pb-2">
        {visible.map((vid, idx) => (
          <div
            key={vid.id}
            style={{ animationDelay: `${idx * 45}ms` }}
            className="stagger-in gold-card rounded-[18px] overflow-hidden relative aspect-[9/16] bg-black group"
          >
            <button
              type="button"
              onClick={() => handleOpenVideo(vid)}
              className="w-full h-full text-left cursor-pointer active:scale-[0.98] transition-all block"
            >
              <SafeImage
                src={vid.thumbnail}
                alt={vid.title}
                className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/90" />

              {/* Top Badges: Duration & Uploaded / HD */}
              <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-1.5">
                <span className="gold-btn rounded-md px-2 py-0.5 text-[9.5px] font-extrabold tracking-wide shadow">
                  {vid.isUploaded ? 'UPLOADED' : '9:16 HD'}
                </span>
                <span className="rounded-md bg-black/80 border border-[#f5cf6e]/60 px-2 py-0.5 text-[10px] font-bold text-[#ffe99e] tabular-nums">
                  {vid.duration}
                </span>
              </div>

              {/* Clean Bottom Title & Views */}
              <div className="absolute inset-x-0 bottom-0 p-2.5 space-y-1">
                <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-[#fce597] bg-black/65 border border-[#f3c861]/35 rounded-full px-2 py-0.5">
                  <Eye className="w-2.5 h-2.5" />
                  {vid.views}
                </span>
                <h3 className="text-[12.5px] font-bold text-white leading-snug line-clamp-2 drop-shadow">
                  {vid.title}
                </h3>
                <p className="text-[10px] text-[#e7d4a2] truncate">
                  {vid.uploadedBy ? `${vid.uploadedBy} · ` : ''}
                  {vid.category}
                </p>
              </div>
            </button>

            {vid.isUploaded && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteUploadedVideo(vid.id);
                }}
                aria-label={`Delete ${vid.title}`}
                className="absolute top-10 right-2.5 w-7 h-7 rounded-full bg-black/80 border border-red-400/70 text-red-200 flex items-center justify-center cursor-pointer z-10"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Show All */}
      <div className="py-4 flex justify-center">
        <button
          type="button"
          onClick={() => setActiveTab('All Videos')}
          className="min-h-[44px] gold-outline-btn rounded-full px-8 py-2.5 text-[13.5px] font-bold cursor-pointer active:scale-95"
        >
          Show All Reels ({allVideos.length})
        </button>
      </div>

      <BottomNav active="videos" variant="media" onNavigate={onNavigate} />

      {/* Video Upload Modal */}
      {uploadOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3"
          onClick={resetUploadModal}
        >
          <form
            onSubmit={handleSubmitUpload}
            onClick={(e) => e.stopPropagation()}
            className="gold-card-glow rounded-[26px] max-w-md w-full p-5 space-y-3.5 max-h-[92dvh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#ffe99e] font-bold text-[16px]">
                <Film className="w-5 h-5 text-[#f5cf6e]" />
                <span>Upload Vertical 9:16 Video</span>
              </div>
              <button
                type="button"
                onClick={resetUploadModal}
                aria-label="Close upload modal"
                className="w-8 h-8 rounded-full gold-outline-btn flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-[#fce597]" />
              </button>
            </div>

            {!uploadPreviewUrl ? (
              <button
                type="button"
                onClick={() => uploadInputRef.current?.click()}
                disabled={uploadBusy}
                className="w-full py-7 rounded-2xl border-2 border-dashed border-[#f5cf6e]/65 bg-[#071a38] flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[#fff0ba] active:scale-[0.99]"
              >
                <Video className="w-9 h-9 text-[#f5cf6e]" />
                <span className="text-[13.5px] font-bold text-white">
                  {uploadBusy ? 'Processing Video...' : 'Tap to Select Video File'}
                </span>
                <span className="text-[11px] text-[#e7d4a2]">
                  MP4, MOV, or WEBM · Max 60 MB · Vertical 9:16 recommended
                </span>
              </button>
            ) : (
              <div className="flex items-center gap-3 gold-card rounded-2xl p-2.5">
                <video
                  src={uploadPreviewUrl}
                  controls
                  playsInline
                  className="w-24 aspect-[9/16] rounded-xl bg-black border border-[#f5cf6e]/60 object-cover shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="text-[12.5px] font-bold text-white truncate">
                    {uploadFile?.name || 'Selected Video'}
                  </div>
                  <div className="text-[11px] text-[#e7d4a2] tabular-nums">
                    Duration: {uploadDuration}
                  </div>
                  <button
                    type="button"
                    onClick={() => uploadInputRef.current?.click()}
                    className="gold-outline-btn rounded-full px-3 py-1 text-[11px] font-bold cursor-pointer"
                  >
                    Change Video
                  </button>
                </div>
              </div>
            )}

            <label className="block">
              <span className="text-[11.5px] font-bold text-[#fce597]">Video Title *</span>
              <input
                type="text"
                value={uploadTitle}
                onChange={(e) => setUploadTitle(e.target.value)}
                placeholder="e.g. My Runway Audition Walk"
                className="mt-1 w-full rounded-xl bg-[#071a38] border border-[#f3c861]/50 px-3.5 py-2.5 text-[13px] text-white placeholder:text-[#96add1] focus:outline-none focus:border-[#fff0ba]"
              />
            </label>

            <label className="block">
              <span className="text-[11.5px] font-bold text-[#fce597]">Category</span>
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value as VideoItem['category'])}
                className="mt-1 w-full rounded-xl bg-[#071a38] border border-[#f3c861]/50 px-3.5 py-2.5 text-[13px] text-white focus:outline-none cursor-pointer"
              >
                <option value="Fashion Show" className="bg-[#091f42]">Fashion Show</option>
                <option value="Event Highlights" className="bg-[#091f42]">Event Highlights</option>
                <option value="Behind The Scenes" className="bg-[#091f42]">Behind The Scenes</option>
              </select>
            </label>

            <label className="block">
              <span className="text-[11.5px] font-bold text-[#fce597]">Description (Optional)</span>
              <textarea
                rows={2}
                value={uploadDesc}
                onChange={(e) => setUploadDesc(e.target.value)}
                placeholder="Describe your look, walk, or backstage clip..."
                className="mt-1 w-full rounded-xl bg-[#071a38] border border-[#f3c861]/50 px-3.5 py-2 text-[12.5px] text-white placeholder:text-[#96add1] focus:outline-none resize-none"
              />
            </label>

            {uploadError && (
              <p className="text-[12px] text-red-300 bg-red-950/50 border border-red-500/45 rounded-xl px-3 py-2">
                {uploadError}
              </p>
            )}

            <button
              type="submit"
              disabled={uploadBusy}
              className="w-full min-h-[46px] gold-btn gold-shimmer-cta rounded-full py-2.5 text-[13.5px] font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <Upload className="w-4 h-4" />
              {uploadBusy ? 'Uploading...' : 'Publish Reel Now'}
            </button>
          </form>
        </div>
      )}

      {/* Full-Height Vertical 9:16 Luxury Reels Player Modal */}
      {playing && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
          onClick={handleCloseVideo}
        >
          <div
            className="relative w-full max-w-[400px] h-[min(92dvh,780px)] aspect-[9/16] rounded-[28px] border-2 border-[#f5cf6e]/80 shadow-[0_0_50px_rgba(243,200,97,0.35)] overflow-hidden bg-black flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Full-Bleed Vertical Video Surface (Real <video> when uploaded, animated still otherwise) */}
            <div
              role="button"
              tabIndex={0}
              onClick={handleToggleModalPlay}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') handleToggleModalPlay();
              }}
              aria-label={isPlayingMedia ? 'Pause reel' : 'Play reel'}
              className="absolute inset-0 cursor-pointer overflow-hidden"
            >
              {playing.videoUrl ? (
                <video
                  ref={activeVideoRef}
                  src={playing.videoUrl}
                  poster={playing.thumbnail}
                  autoPlay
                  loop
                  playsInline
                  muted={isMuted || selectedTrackId !== 'none'}
                  onTimeUpdate={(e) => {
                    const v = e.currentTarget;
                    if (Number.isFinite(v.duration) && v.duration > 0) {
                      setProgress((v.currentTime / v.duration) * 100);
                      const mins = Math.floor(v.currentTime / 60);
                      const secs = Math.floor(v.currentTime % 60);
                      setCurrentTimeLabel(
                        `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
                      );
                    }
                  }}
                  className="w-full h-full object-cover"
                />
              ) : (
                <SafeImage
                  src={playing.thumbnail}
                  alt={playing.title}
                  className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                    isPlayingMedia ? 'scale-[1.09]' : 'scale-100'
                  }`}
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/92" />

              {/* Center Play/Pause indicator */}
              <div
                className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-200 ${
                  !isPlayingMedia || showCenterIcon ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="w-16 h-16 rounded-full gold-btn flex items-center justify-center shadow-[0_0_32px_rgba(243,200,97,0.7)]">
                  {isPlayingMedia ? (
                    <Pause className="w-7 h-7 fill-[#160e02]" />
                  ) : (
                    <Play className="w-7 h-7 fill-[#160e02] ml-1" />
                  )}
                </div>
              </div>
            </div>

            {/* Top Floating Header inside 9:16 Reel */}
            <div className="relative z-10 p-3.5 flex items-center justify-between gap-2 pointer-events-none">
              <div className="flex items-center gap-2 bg-black/65 backdrop-blur-md border border-[#f5cf6e]/45 rounded-full px-3 py-1.5 pointer-events-auto">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[11px] font-bold text-[#ffe9a8] tracking-wide">
                  {playing.videoUrl ? 'PLAYING VIDEO · 9:16' : 'COUTURE REELS · 9:16'}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCloseVideo}
                aria-label="Close reel"
                className="pointer-events-auto w-10 h-10 rounded-full bg-black/75 border border-[#f5cf6e] text-[#fce597] flex items-center justify-center cursor-pointer active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Controls */}
            <div className="relative z-10 mt-auto flex flex-col justify-end p-3.5 space-y-2.5">
              <div className="flex items-end justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-1">
                  <span className="inline-block gold-btn rounded-full px-2.5 py-0.5 text-[10px] font-extrabold">
                    {playing.category}
                  </span>
                  <h3 className="text-[19px] font-bold text-white font-serif leading-tight drop-shadow">
                    {playing.title}
                  </h3>
                  <p className="text-[11.5px] text-[#f2dfb0] line-clamp-2 leading-snug">
                    {playing.description}
                  </p>
                  <p className="text-[10.5px] text-[#d9c28a] tabular-nums">
                    {playing.date} · {playing.views} views
                  </p>
                </div>

                <div className="flex flex-col items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                    className="w-11 h-11 rounded-full bg-black/70 border border-[#f5cf6e]/70 text-[#ffe99e] flex items-center justify-center cursor-pointer active:scale-95"
                  >
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMusicSheetOpen((o) => !o)}
                    aria-label="Select reel music"
                    className="w-11 h-11 rounded-full gold-btn flex items-center justify-center cursor-pointer active:scale-95 shadow-[0_0_16px_rgba(243,200,97,0.5)]"
                  >
                    <Disc3 className={`w-5 h-5 ${audioActiveNow ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Compact Music Pill Button */}
              <button
                type="button"
                onClick={() => setMusicSheetOpen((o) => !o)}
                className="w-full rounded-full bg-black/70 border border-[#f5cf6e]/45 px-3.5 py-2 flex items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Music2 className="w-3.5 h-3.5 text-[#f5cf6e] shrink-0" />
                  <span className="text-[11.5px] font-semibold text-[#ffe9a8] truncate">
                    {selectedTrackLabel}
                  </span>
                </div>
                {musicSheetOpen ? (
                  <ChevronDown className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                ) : (
                  <ChevronUp className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                )}
              </button>

              {musicSheetOpen && (
                <div className="rounded-2xl bg-[#071a38]/95 border border-[#f5cf6e]/55 p-3 space-y-2.5 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10.5px] text-[#e7d4a2] w-11">Volume</span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        setIsMuted(false);
                        setVolume(Number(e.target.value));
                      }}
                      aria-label="Music volume"
                      className="flex-1 accent-[#f5cf6e] cursor-pointer"
                    />
                    <span className="text-[10.5px] text-[#ffe599] tabular-nums w-8 text-right">
                      {Math.round((isMuted ? 0 : volume) * 100)}%
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    {adminTracks.map((track) => {
                      const active = selectedTrackId === track.id;
                      return (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => handleSelectTrack(track.id)}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                            active
                              ? 'gold-btn'
                              : 'border border-[#f5cf6e]/55 text-[#ffe9a8]'
                          }`}
                        >
                          ★ {track.name}
                        </button>
                      );
                    })}
                    {RUNWAY_TRACKS.map((track) => {
                      const active = selectedTrackId === track.id;
                      return (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => handleSelectTrack(track.id)}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                            active
                              ? 'gold-btn'
                              : 'border border-[#f3c861]/30 text-[#f3e3ba]'
                          }`}
                        >
                          {track.title}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => handleSelectTrack('none')}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                        selectedTrackId === 'none'
                          ? 'gold-btn'
                          : 'border border-[#f3c861]/30 text-[#f3e3ba]'
                      }`}
                    >
                      Original
                    </button>
                  </div>
                </div>
              )}

              {/* Bottom Scrubber */}
              <div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={progress}
                  onChange={(e) => handleScrub(Number(e.target.value))}
                  aria-label="Video progress"
                  className="w-full accent-[#f5cf6e] cursor-pointer"
                />
                <div className="flex items-center justify-between text-[10.5px] text-[#ffe9ad] tabular-nums">
                  <span>{playing.videoUrl ? currentTimeLabel : isPlayingMedia ? 'Playing Reel' : 'Paused'}</span>
                  <span>{playing.duration}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
