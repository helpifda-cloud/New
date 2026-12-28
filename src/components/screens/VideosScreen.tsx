import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Clapperboard,
  Disc3,
  Eye,
  Music2,
  Pause,
  Play,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { VIDEOS, type AdminMusicTrack, type ScreenId, type VideoItem } from '../../data/coutureData';
import { RUNWAY_TRACKS, runwayAudio, type RunwayTrack } from '../../utils/runwayAudio';
import { BottomNav, SafeImage, ScreenHeader } from '../CoutureChrome';

interface VideosScreenProps {
  unreadCount: number;
  adminTracks: AdminMusicTrack[];
  onOpenMenu: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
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
  onOpenMenu,
  onNavigate,
  onOpenNotifications,
}: VideosScreenProps) {
  const [activeTab, setActiveTab] = useState<'All Videos' | VideoItem['category']>('All Videos');
  const [playing, setPlaying] = useState<VideoItem | null>(null);
  const [isPlayingMedia, setIsPlayingMedia] = useState(false);
  const [progress, setProgress] = useState(14);
  const [showCenterIcon, setShowCenterIcon] = useState(false);
  const [musicSheetOpen, setMusicSheetOpen] = useState(false);

  // User-side Music Selector (Upload is strictly Admin-side only)
  const [selectedTrackId, setSelectedTrackId] = useState<string>(RUNWAY_TRACKS[0].id);
  const [isPreviewingMusic, setIsPreviewingMusic] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [isMuted, setIsMuted] = useState(false);

  const builtinTrack: RunwayTrack | undefined = RUNWAY_TRACKS.find((t) => t.id === selectedTrackId);
  const selectedAdminTrack: AdminMusicTrack | undefined = adminTracks.find(
    (t) => t.id === selectedTrackId,
  );

  const visible = useMemo(
    () => (activeTab === 'All Videos' ? VIDEOS : VIDEOS.filter((v) => v.category === activeTab)),
    [activeTab],
  );

  useEffect(() => {
    return () => {
      runwayAudio.stop();
    };
  }, []);

  useEffect(() => {
    runwayAudio.setVolume(isMuted ? 0 : volume);
  }, [volume, isMuted]);

  useEffect(() => {
    if (!playing || !isPlayingMedia) return;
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
    setProgress(8);
    setIsPlayingMedia(true);
    setIsPreviewingMusic(false);
    setMusicSheetOpen(false);
    setShowCenterIcon(false);
    if (selectedTrackId !== 'none') {
      startMusic(selectedTrackId);
    }
  };

  const handleCloseVideo = () => {
    setPlaying(null);
    setIsPlayingMedia(false);
    setMusicSheetOpen(false);
    runwayAudio.stop();
    setIsPreviewingMusic(false);
  };

  const handleToggleModalPlay = () => {
    setShowCenterIcon(true);
    window.setTimeout(() => setShowCenterIcon(false), 750);
    if (isPlayingMedia) {
      setIsPlayingMedia(false);
      runwayAudio.stop();
    } else {
      setIsPlayingMedia(true);
      if (selectedTrackId !== 'none') {
        startMusic(selectedTrackId);
      }
    }
  };

  const selectedTrackLabel =
    selectedTrackId === 'none'
      ? 'Muted / Original'
      : selectedAdminTrack?.name || builtinTrack?.title || 'Golden Runway Beat';

  const audioActiveNow =
    isPreviewingMusic || (!!playing && isPlayingMedia && selectedTrackId !== 'none');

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

      {/* Videos Hero */}
      <div className="relative px-4 pt-3 pb-2 flex items-center justify-between gap-2">
        <div className="flex-1 text-center sm:text-left">
          <div className="inline-flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-full gold-outline-btn flex items-center justify-center shrink-0">
              <Play className="w-5 h-5 text-[#f7cf6a] fill-[#f7cf6a] ml-0.5" />
            </div>
            <h1 className="gold-text-script text-[52px] sm:text-[60px] leading-[1.15] py-1 pr-2">
              Videos
            </h1>
          </div>
          <p className="text-[13px] italic text-[#fff2cc] font-serif">
            Vertical 9:16 Runway Reels &amp; Highlights
          </p>
        </div>
        <SafeImage
          src="/assets/extracted/hero-queen-videos.jpg"
          alt="Couture D'Or Video Reel"
          className="hidden sm:block w-36 h-28 object-cover object-top rounded-2xl mask-fade-edges shrink-0"
        />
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
                className={`min-h-[42px] px-4 py-2 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-all active:scale-95 ${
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
              No Music
            </button>
          </div>
        </div>
      </section>

      {/* Vertical 9:16 Reels Grid (Zero clipped timestamps!) */}
      <div className="px-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5 flex-1 content-start pb-2">
        {visible.map((vid, idx) => (
          <button
            key={vid.id}
            type="button"
            onClick={() => handleOpenVideo(vid)}
            style={{ animationDelay: `${idx * 45}ms` }}
            className="stagger-in gold-card rounded-[18px] overflow-hidden text-left group cursor-pointer hover:border-[#fff0ba] active:scale-[0.98] transition-all relative aspect-[9/16] bg-black"
          >
            <SafeImage
              src={vid.thumbnail}
              alt={vid.title}
              className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
            />
            {/* Clean dark scrim over baked thumbnail edges & center */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/90" />

            {/* Top Badges: Duration & HD */}
            <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-1.5">
              <span className="gold-btn rounded-md px-2 py-0.5 text-[9.5px] font-extrabold tracking-wide shadow">
                9:16 HD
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
              <p className="text-[10px] text-[#e7d4a2] truncate">{vid.category}</p>
            </div>
          </button>
        ))}
      </div>

      {/* View More Videos */}
      <div className="py-4 flex justify-center">
        <button
          type="button"
          onClick={() => setActiveTab('All Videos')}
          className="min-h-[44px] gold-outline-btn rounded-full px-8 py-2.5 text-[13.5px] font-bold cursor-pointer active:scale-95"
        >
          Show All Reels
        </button>
      </div>

      <BottomNav active="videos" variant="media" onNavigate={onNavigate} />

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
            {/* Full-Bleed Vertical Video Surface (tap anywhere to play/pause) */}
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
              <SafeImage
                src={playing.thumbnail}
                alt={playing.title}
                className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                  isPlayingMedia ? 'scale-[1.09]' : 'scale-100'
                }`}
              />
              {/* Soft luxury vignette so text & controls always pop cleanly */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/92" />

              {/* Center Play/Pause indicator — ONLY appears when paused or briefly on tap */}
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
                  COUTURE REELS · 9:16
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

            {/* Right-side floating vertical action controls (Mute & Music) */}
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

              {/* Expandable User Music Selector (Select ONLY — No Upload) */}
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
                      Mute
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
                  onChange={(e) => setProgress(Number(e.target.value))}
                  aria-label="Video progress"
                  className="w-full accent-[#f5cf6e] cursor-pointer"
                />
                <div className="flex items-center justify-between text-[10.5px] text-[#ffe9ad] tabular-nums">
                  <span>{isPlayingMedia ? 'Playing Reel' : 'Paused'}</span>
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
