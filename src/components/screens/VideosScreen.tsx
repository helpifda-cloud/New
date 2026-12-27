import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CalendarDays,
  Clapperboard,
  Disc3,
  Music2,
  Pause,
  Play,
  Sparkles,
  Star,
  Trophy,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { VIDEOS, type ScreenId, type VideoItem } from '../../data/coutureData';
import { RUNWAY_TRACKS, runwayAudio, type RunwayTrack } from '../../utils/runwayAudio';
import { BottomNav, SafeImage, ScreenHeader } from '../CoutureChrome';

interface VideosScreenProps {
  unreadCount: number;
  onOpenMenu: () => void;
  onNavigate: (screen: ScreenId) => void;
  onOpenNotifications: () => void;
}

const TABS: {
  id: 'All Videos' | VideoItem['category'];
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'All Videos', label: 'All Videos', icon: Clapperboard },
  { id: 'Fashion Show', label: 'Fashion Show', icon: Sparkles },
  { id: 'Event Highlights', label: 'Event Highlights', icon: Trophy },
  { id: 'Behind The Scenes', label: 'Behind The Scenes', icon: Star },
];

export function VideosScreen({ unreadCount, onOpenMenu, onNavigate, onOpenNotifications }: VideosScreenProps) {
  const [activeTab, setActiveTab] = useState<'All Videos' | VideoItem['category']>('All Videos');
  const [playing, setPlaying] = useState<VideoItem | null>(null);
  const [isPlayingMedia, setIsPlayingMedia] = useState(false);
  const [progress, setProgress] = useState(18);

  // Music Selector state
  const [selectedTrackId, setSelectedTrackId] = useState<string>(RUNWAY_TRACKS[0].id);
  const [customTrack, setCustomTrack] = useState<{ name: string; url: string } | null>(null);
  const [isPreviewingMusic, setIsPreviewingMusic] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [isMuted, setIsMuted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeTrack: RunwayTrack | undefined = RUNWAY_TRACKS.find((t) => t.id === selectedTrackId);

  const visible = useMemo(
    () => (activeTab === 'All Videos' ? VIDEOS : VIDEOS.filter((v) => v.category === activeTab)),
    [activeTab],
  );

  // Stop audio on unmount and revoke object URLs
  useEffect(() => {
    return () => {
      runwayAudio.stop();
      if (customTrack?.url) {
        URL.revokeObjectURL(customTrack.url);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync volume
  useEffect(() => {
    runwayAudio.setVolume(isMuted ? 0 : volume);
  }, [volume, isMuted]);

  // Animate progress scrubber when video preview is playing
  useEffect(() => {
    if (!playing || !isPlayingMedia) return;
    const id = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.6));
    }, 250);
    return () => window.clearInterval(id);
  }, [playing, isPlayingMedia]);

  const startMusic = (trackId: string, customOverride?: { name: string; url: string } | null) => {
    if (trackId === 'none') {
      runwayAudio.stop();
      return;
    }
    if (trackId === 'custom') {
      const target = customOverride ?? customTrack;
      if (target) runwayAudio.playCustomUrl(target.url);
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
    if (playing && isPlayingMedia) {
      startMusic(trackId);
    } else if (isPreviewingMusic) {
      startMusic(trackId);
    }
  };

  const handleToggleMusicBar = () => {
    if (isPreviewingMusic) {
      runwayAudio.stop();
      setIsPreviewingMusic(false);
    } else {
      if (selectedTrackId === 'none') {
        setSelectedTrackId(RUNWAY_TRACKS[0].id);
        startMusic(RUNWAY_TRACKS[0].id);
      } else {
        startMusic(selectedTrackId);
      }
      setIsPreviewingMusic(true);
    }
  };

  const handleUploadCustomMusic = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customTrack?.url) URL.revokeObjectURL(customTrack.url);
    const url = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^/.]+$/, '');
    const nextCustom = { name: cleanName, url };
    setCustomTrack(nextCustom);
    setSelectedTrackId('custom');
    if (playing && isPlayingMedia) {
      startMusic('custom', nextCustom);
    } else {
      startMusic('custom', nextCustom);
      setIsPreviewingMusic(true);
    }
    e.target.value = '';
  };

  const handleOpenVideo = (vid: VideoItem) => {
    setPlaying(vid);
    setProgress(12);
    setIsPlayingMedia(true);
    setIsPreviewingMusic(false);
    if (selectedTrackId !== 'none') {
      startMusic(selectedTrackId);
    }
  };

  const handleCloseVideo = () => {
    setPlaying(null);
    setIsPlayingMedia(false);
    runwayAudio.stop();
    setIsPreviewingMusic(false);
  };

  const handleToggleModalPlay = () => {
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
      : selectedTrackId === 'custom'
        ? customTrack?.name || 'Custom Track'
        : activeTrack?.title || 'Golden Runway Beat';

  const audioActiveNow = isPreviewingMusic || (!!playing && isPlayingMedia && selectedTrackId !== 'none');

  return (
    <div className="min-h-full flex flex-col luxury-stage-bg gold-ribbon-wave screen-enter">
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleUploadCustomMusic}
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

      {/* Videos Hero */}
      <div className="relative px-4 pt-1 pb-2 flex items-center justify-between gap-2">
        <div className="flex-1 text-center sm:text-left">
          <div className="inline-flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-full gold-outline-btn flex items-center justify-center shrink-0">
              <Play className="w-5 h-5 text-[#f7cf6a] fill-[#f7cf6a] ml-0.5" />
            </div>
            <h1 className="gold-text-script text-[52px] sm:text-[60px] leading-[0.82]">Videos</h1>
          </div>
          <p className="text-[13px] italic text-[#fff2cc] font-serif mt-1.5">
            Relive the Glamour of Couture D&apos;Or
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

      {/* Background Music Selector Bar */}
      <section className="px-3 pb-3">
        <div className="gold-card-glow rounded-[20px] p-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={handleToggleMusicBar}
                aria-label={isPreviewingMusic ? 'Pause soundtrack' : 'Preview soundtrack'}
                className="w-10 h-10 rounded-full gold-btn flex items-center justify-center shrink-0 cursor-pointer"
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
                  <span>Video Soundtrack</span>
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
              onClick={() => fileInputRef.current?.click()}
              className="gold-outline-btn rounded-full px-3 py-2 text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0"
            >
              <Upload className="w-3.5 h-3.5 text-[#f5cf6e]" />
              Upload
            </button>
          </div>

          {/* Horizontal Scrollable Music Track Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {RUNWAY_TRACKS.map((track) => {
              const active = selectedTrackId === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleSelectTrack(track.id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                    active ? 'gold-btn' : 'bg-[#120d06] border border-[#f3c861]/35 text-[#f4e3b8] hover:border-[#f3c861]'
                  }`}
                >
                  <Disc3 className={`w-3.5 h-3.5 shrink-0 ${active && audioActiveNow ? 'animate-spin' : ''}`} />
                  {track.title}
                </button>
              );
            })}

            {customTrack && (
              <button
                type="button"
                onClick={() => handleSelectTrack('custom')}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                  selectedTrackId === 'custom'
                    ? 'gold-btn'
                    : 'bg-[#120d06] border border-[#f3c861]/35 text-[#f4e3b8]'
                }`}
              >
                <Music2 className="w-3.5 h-3.5 shrink-0" />
                {customTrack.name}
              </button>
            )}

            <button
              type="button"
              onClick={() => handleSelectTrack('none')}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                selectedTrackId === 'none'
                  ? 'gold-btn'
                  : 'bg-[#120d06] border border-[#f3c861]/35 text-[#f4e3b8]'
              }`}
            >
              <VolumeX className="w-3.5 h-3.5 shrink-0" />
              No Music
            </button>
          </div>
        </div>
      </section>

      {/* 2x3 Video Grid */}
      <div className="px-3 grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 content-start">
        {visible.map((vid) => (
          <button
            key={vid.id}
            type="button"
            onClick={() => handleOpenVideo(vid)}
            className="gold-card rounded-[16px] overflow-hidden text-left group cursor-pointer hover:border-[#fff0ba] transition-all"
          >
            <div className="relative aspect-[16/7.4] overflow-hidden bg-black">
              <SafeImage
                src={vid.thumbnail}
                alt={vid.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-2 border-[#f5cf6e]/80 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all shadow-[0_0_20px_rgba(243,200,97,0.65)]" />
              </div>
              <span className="sr-only">Play {vid.title} ({vid.duration})</span>
            </div>

            <div className="px-3 py-2.5 flex items-center justify-between gap-2 bg-gradient-to-b from-[#130d05] to-[#0a0703]">
              <div className="min-w-0">
                <h3 className="text-[13px] font-bold text-white truncate">{vid.title}</h3>
                <p className="text-[11px] text-[#e7d4a2] inline-flex items-center gap-1 mt-0.5 tabular-nums">
                  <CalendarDays className="w-3 h-3 text-[#f5cf6e]" />
                  {vid.date} · {vid.views} views
                </p>
              </div>
              <span className="gold-btn rounded-md px-2 py-0.5 text-[10px] font-extrabold shrink-0">
                HD
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* View More Videos */}
      <div className="py-4 flex justify-center">
        <button
          type="button"
          onClick={() => setActiveTab('All Videos')}
          className="gold-outline-btn rounded-full px-8 py-2.5 text-[13.5px] font-bold cursor-pointer"
        >
          View More Videos →
        </button>
      </div>

      <BottomNav active="videos" variant="media" onNavigate={onNavigate} />

      {/* Interactive Video Preview Modal with Integrated Music Studio */}
      {playing && (
        <div
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={handleCloseVideo}
        >
          <div
            className="gold-card-glow rounded-t-[28px] sm:rounded-[24px] max-w-lg w-full overflow-hidden max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-black">
              <SafeImage
                src={playing.thumbnail}
                alt={playing.title}
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  isPlayingMedia ? 'scale-[1.04]' : 'scale-100'
                }`}
              />
              <button
                type="button"
                onClick={handleCloseVideo}
                aria-label="Close video player"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/75 border border-[#f5cf6e] text-[#fce597] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Center Play/Pause Overlay */}
              <button
                type="button"
                onClick={handleToggleModalPlay}
                aria-label={isPlayingMedia ? 'Pause video' : 'Play video'}
                className="absolute inset-0 m-auto w-14 h-14 rounded-full gold-btn flex items-center justify-center shadow-[0_0_28px_rgba(243,200,97,0.65)] cursor-pointer"
              >
                {isPlayingMedia ? (
                  <Pause className="w-6 h-6 fill-[#160e02]" />
                ) : (
                  <Play className="w-6 h-6 fill-[#160e02] ml-0.5" />
                )}
              </button>

              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black via-black/75 to-transparent">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={progress}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  aria-label="Video progress"
                  className="w-full accent-[#f5cf6e] cursor-pointer"
                />
                <div className="flex items-center justify-between text-[11px] text-[#ffe9ad] tabular-nums mt-1">
                  <span>{playing.category} · HD Stream</span>
                  <span>{playing.duration}</span>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div>
                <h3 className="text-[18px] font-bold text-white font-serif">{playing.title}</h3>
                <p className="text-[12px] text-[#e7d4a2] mt-0.5 tabular-nums">
                  {playing.date} · {playing.views} views
                </p>
                <p className="text-[12.5px] text-[#fff4d8] mt-1.5 leading-relaxed">{playing.description}</p>
              </div>

              {/* Integrated Soundtrack Switcher inside Player */}
              <div className="rounded-2xl border border-[#f3c861]/40 bg-[#120d06] p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Music2 className="w-4 h-4 text-[#f5cf6e] shrink-0" />
                    <span className="text-[12px] font-bold text-[#fce597] truncate">
                      Select Music: {selectedTrackLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                    className="w-8 h-8 rounded-full gold-outline-btn flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-[#f5cf6e]" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#f5cf6e]" />
                    )}
                  </button>
                </div>

                {/* Volume Slider */}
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
                            : 'border border-[#f3c861]/30 text-[#f3e3ba] hover:border-[#f3c861]'
                        }`}
                      >
                        {track.title}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap border border-[#f5cf6e] text-[#ffe89e] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Upload className="w-3 h-3" />
                    Own Audio
                  </button>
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
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
