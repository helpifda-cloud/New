import React, { useEffect, useState } from 'react';
import {
  Award,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  Handshake,
  Headphones,
  Home,
  Image as ImageIcon,
  Lock,
  MessageCircle,
  Monitor,
  PlaySquare,
  Scale,
  Send,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Trophy,
  User,
  Users,
  Vote,
  X,
} from 'lucide-react';
import {
  AWARD_CATEGORIES,
  DEFAULT_CERTIFICATE_SETTINGS,
  DEFAULT_REGISTRATION_FEES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PARTICIPANTS,
  type AdminMusicTrack,
  type AwardCategory,
  type CertificateSettings,
  type NotificationItem,
  type Participant,
  type ParticipantCategory,
  type ProfileFrameId,
  type ScreenId,
  type VideoItem,
} from './data/coutureData';
import { deleteVideoBlob, getVideoBlob, saveVideoBlob } from './utils/videoStore';
import { SafeImage } from './components/CoutureChrome';
import { GoldConfettiBurst, GoldStardust } from './components/LuxuryEffects';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import {
  buildParticipantShareUrl,
  copyTextSafely,
  initNativeShell,
  nativeShare,
  triggerHaptic,
} from './utils/nativeBridge';
import { HomeScreen } from './components/screens/HomeScreen';
import { ParticipantsScreen } from './components/screens/ParticipantsScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { VotingScreen } from './components/screens/VotingScreen';
import { ResultsScreen } from './components/screens/ResultsScreen';
import { AwardsScreen } from './components/screens/AwardsScreen';
import { EventsScreen } from './components/screens/EventsScreen';
import { RegisterScreen, type RegistrationPayload } from './components/screens/RegisterScreen';
import { CertificateScreen } from './components/screens/CertificateScreen';
import { JuryScreen } from './components/screens/JuryScreen';
import { SponsorsScreen } from './components/screens/SponsorsScreen';
import { GalleryScreen } from './components/screens/GalleryScreen';
import { VideosScreen } from './components/screens/VideosScreen';
import { SupportScreen } from './components/screens/SupportScreen';
import { AdminPanelScreen } from './components/screens/AdminPanelScreen';

interface NavEntry {
  id: ScreenId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const USER_NAV_ITEMS: NavEntry[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'participants', label: 'Participants', icon: Users },
  { id: 'profile', label: 'Participant Profile', icon: User },
  { id: 'voting', label: 'Live Voting', icon: Vote },
  { id: 'results', label: 'Results Podium', icon: Star },
  { id: 'awards', label: 'Awards & Prizes', icon: Trophy },
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'register', label: 'Registration Form', icon: ClipboardList },
  { id: 'certificate', label: 'My Certificate', icon: Award },
  { id: 'jury', label: 'Jury Panel', icon: Scale },
  { id: 'sponsors', label: 'Sponsors', icon: Handshake },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'videos', label: 'Videos', icon: PlaySquare },
  { id: 'support', label: 'Support', icon: Headphones },
];

const STORAGE_KEY = 'couture_dor_prototype_v4';

interface StoredState {
  votesById: Record<string, number>;
  votedIds: string[];
  likedIds: string[];
  activeFrameId: ProfileFrameId;
  customFramePng: string | null;
  currentUserParticipantId: string | null;
  participantPatches: Record<string, Partial<Participant>>;
  registeredParticipants: Participant[];
  certSettings?: CertificateSettings;
  registrationFees?: Record<string, number>;
  awards?: AwardCategory[];
  uploadedVideos?: VideoItem[];
}

interface ShareModalState {
  title: string;
  text: string;
  url: string;
}

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [history, setHistory] = useState<ScreenId[]>([]);
  const [selectedParticipantId, setSelectedParticipantId] = useState<string>('selina');
  const [previewMode, setPreviewMode] = useState<'mobile' | 'desktop'>('desktop');

  const [participants, setParticipants] = useState<Participant[]>(INITIAL_PARTICIPANTS);
  const [votedIds, setVotedIds] = useState<string[]>([]);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const [currentUserParticipantId, setCurrentUserParticipantId] = useState<string | null>(null);
  const [activeFrameId, setActiveFrameId] = useState<ProfileFrameId>('rectangle-gold');
  const [customFramePng, setCustomFramePng] = useState<string | null>(null);
  const [certSettings, setCertSettings] = useState<CertificateSettings>(
    DEFAULT_CERTIFICATE_SETTINGS,
  );
  const [registrationFees, setRegistrationFees] = useState<Record<string, number>>(
    DEFAULT_REGISTRATION_FEES,
  );
  const [awards, setAwards] = useState<AwardCategory[]>(AWARD_CATEGORIES);
  const [adminTracks, setAdminTracks] = useState<AdminMusicTrack[]>([]);
  const [uploadedVideos, setUploadedVideos] = useState<VideoItem[]>([]);

  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [splashOpen, setSplashOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ image: string; title: string; subtitle?: string } | null>(null);
  const [registrationSuccess, setRegistrationSuccess] = useState<RegistrationPayload | null>(null);
  const [shareModal, setShareModal] = useState<ShareModalState | null>(null);
  const [shareCopied, setShareCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);

  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ from: 'team' | 'user'; text: string }[]>([
    {
      from: 'team',
      text: "Welcome to COUTURE D'OR Support! How can we assist you with registration, voting, or your certificate today?",
    },
  ]);

  // Restore saved state + handle ?participant=<id> deep-link
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      let loadedParticipants = INITIAL_PARTICIPANTS;

      if (raw) {
        const saved = JSON.parse(raw) as Partial<StoredState>;
        const extras = Array.isArray(saved.registeredParticipants)
          ? saved.registeredParticipants
          : [];
        const patches = saved.participantPatches || {};
        const votesById = saved.votesById || {};

        loadedParticipants = [...INITIAL_PARTICIPANTS, ...extras].map((p) => {
          const patch = patches[p.id];
          const v = votesById[p.id];
          return {
            ...p,
            ...(patch || {}),
            votes: typeof v === 'number' ? v : (patch?.votes ?? p.votes),
          };
        });
        setParticipants(loadedParticipants);

        if (Array.isArray(saved.votedIds)) setVotedIds(saved.votedIds);
        if (Array.isArray(saved.likedIds)) setLikedIds(saved.likedIds);
        if (saved.activeFrameId) setActiveFrameId(saved.activeFrameId);
        if (typeof saved.customFramePng === 'string' || saved.customFramePng === null) {
          setCustomFramePng(saved.customFramePng);
        }
        if (
          typeof saved.currentUserParticipantId === 'string' ||
          saved.currentUserParticipantId === null
        ) {
          setCurrentUserParticipantId(saved.currentUserParticipantId);
        }
        if (saved.certSettings) {
          setCertSettings({ ...DEFAULT_CERTIFICATE_SETTINGS, ...saved.certSettings });
        }
        if (saved.registrationFees) {
          setRegistrationFees({ ...DEFAULT_REGISTRATION_FEES, ...saved.registrationFees });
        }
        if (Array.isArray(saved.awards) && saved.awards.length > 0) {
          setAwards(saved.awards);
        }
        if (Array.isArray(saved.uploadedVideos) && saved.uploadedVideos.length > 0) {
          const restoredMeta = saved.uploadedVideos;
          setUploadedVideos(restoredMeta);
          // Rehydrate video blob URLs from IndexedDB asynchronously
          void (async () => {
            const hydrated = await Promise.all(
              restoredMeta.map(async (v) => {
                if (!v.videoBlobKey) return v;
                const blob = await getVideoBlob(v.videoBlobKey);
                if (!blob) return v;
                return { ...v, videoUrl: URL.createObjectURL(blob) };
              }),
            );
            setUploadedVideos(hydrated);
          })();
        }

        // Rehydrate participant video blob URLs from IndexedDB
        const videoParticipants = loadedParticipants.filter((p) => p.videoBlobKey);
        if (videoParticipants.length > 0) {
          void (async () => {
            const urlMap: Record<string, string> = {};
            for (const p of videoParticipants) {
              if (!p.videoBlobKey) continue;
              const blob = await getVideoBlob(p.videoBlobKey);
              if (blob) urlMap[p.id] = URL.createObjectURL(blob);
            }
            if (Object.keys(urlMap).length > 0) {
              setParticipants((prev) =>
                prev.map((p) => (urlMap[p.id] ? { ...p, videoUrl: urlMap[p.id] } : p)),
              );
            }
          })();
        }
      }

      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const linkedPid = params.get('participant');
        if (linkedPid && loadedParticipants.some((p) => p.id === linkedPid)) {
          setSelectedParticipantId(linkedPid);
          setScreen('profile');
        }
      }
    } catch {
      // Ignore storage/URL parsing errors
    }
  }, []);

  // Persist updates
  useEffect(() => {
    try {
      const votesById: Record<string, number> = {};
      const participantPatches: Record<string, Partial<Participant>> = {};
      const initialIds = new Set(INITIAL_PARTICIPANTS.map((p) => p.id));
      const registeredParticipants: Participant[] = [];

      for (const p of participants) {
        votesById[p.id] = p.votes;
        if (!initialIds.has(p.id)) {
          // Strip ephemeral blob URL before writing to localStorage
          const { videoUrl: _drop, ...safeP } = p;
          registeredParticipants.push(safeP as Participant);
        } else {
          participantPatches[p.id] = {
            name: p.name,
            category: p.category,
            certId: p.certId,
            certificateIssued: p.certificateIssued,
            certificateLocation: p.certificateLocation,
            certificatePhoto: p.certificatePhoto,
            certificateLink: p.certificateLink,
            gallery: p.gallery,
            videoBlobKey: p.videoBlobKey,
            videoName: p.videoName,
          };
        }
      }

      const safeVideos = uploadedVideos.map(({ videoUrl: _drop, ...rest }) => rest);

      const payload: StoredState = {
        votesById,
        votedIds,
        likedIds,
        activeFrameId,
        customFramePng,
        currentUserParticipantId,
        participantPatches,
        registeredParticipants,
        certSettings,
        registrationFees,
        awards,
        uploadedVideos: safeVideos,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota exceeded errors
    }
  }, [
    participants,
    votedIds,
    likedIds,
    activeFrameId,
    customFramePng,
    currentUserParticipantId,
    certSettings,
    registrationFees,
    awards,
    uploadedVideos,
  ]);

  // Wire native Android StatusBar, SplashScreen, and hardware Back Button
  useEffect(() => {
    return initNativeShell(() => {
      if (shareModal) {
        setShareModal(null);
        return true;
      }
      if (lightbox) {
        setLightbox(null);
        return true;
      }
      if (chatOpen) {
        setChatOpen(false);
        return true;
      }
      if (splashOpen) {
        setSplashOpen(false);
        return true;
      }
      if (registrationSuccess) {
        setRegistrationSuccess(null);
        return true;
      }
      if (notifOpen) {
        setNotifOpen(false);
        return true;
      }
      if (menuOpen) {
        setMenuOpen(false);
        return true;
      }
      if (history.length > 0) {
        const prev = history[history.length - 1];
        setHistory((h) => h.slice(0, -1));
        setScreen(prev);
        return true;
      }
      if (screen !== 'home') {
        setScreen('home');
        return true;
      }
      return false;
    });
  }, [
    shareModal,
    lightbox,
    chatOpen,
    splashOpen,
    registrationSuccess,
    notifOpen,
    menuOpen,
    history,
    screen,
  ]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const stageEl = document.getElementById('couture-screen-scroll');
    if (stageEl) stageEl.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigate = (next: ScreenId) => {
    void triggerHaptic('light');
    if (next !== screen) {
      setHistory((prev) => [...prev.slice(-12), screen]);
      setScreen(next);
    }
    setMenuOpen(false);
    setNotifOpen(false);
    requestAnimationFrame(scrollToTop);
  };

  const goBack = () => {
    void triggerHaptic('light');
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory((h) => h.slice(0, -1));
      setScreen(prev);
    } else {
      setScreen('home');
    }
    requestAnimationFrame(scrollToTop);
  };

  const handleSelectParticipant = (id: string) => {
    setSelectedParticipantId(id);
    navigate('profile');
  };

  const handleVote = (id: string) => {
    const target = participants.find((p) => p.id === id);
    if (!target) return;
    const already = votedIds.includes(id);
    if (already) {
      void triggerHaptic('light');
      setVotedIds((prev) => prev.filter((x) => x !== id));
      setParticipants((prev) =>
        prev.map((p) => (p.id === id ? { ...p, votes: Math.max(0, p.votes - 1) } : p)),
      );
      showToast(`Vote removed for ${target.name}.`);
    } else {
      void triggerHaptic('success');
      setBurstKey((k) => k + 1);
      setVotedIds((prev) => [...prev, id]);
      setParticipants((prev) =>
        prev.map((p) => (p.id === id ? { ...p, votes: p.votes + 1 } : p)),
      );
      showToast(`Vote recorded for ${target.name}! Results updated live.`);
    }
  };

  const handleToggleLike = (id: string) => {
    const target = participants.find((p) => p.id === id);
    if (!target) return;
    const already = likedIds.includes(id);
    void triggerHaptic(already ? 'light' : 'medium');
    setLikedIds((prev) => (already ? prev.filter((x) => x !== id) : [...prev, id]));
    showToast(already ? `Removed like from ${target.name}` : `You liked ${target.name}!`);
  };

  const handleShareParticipant = (p: Participant) => {
    void triggerHaptic('light');
    const url = buildParticipantShareUrl(p.id);
    setShareCopied(false);
    setShareModal({
      title: `COUTURE D'OR — ${p.name}`,
      text: `Vote for ${p.name} (${p.category}) at COUTURE D'OR 2026!`,
      url,
    });
  };

  const handleShareCertificate = (p: Participant) => {
    void triggerHaptic('light');
    const url = p.certificateLink || buildParticipantShareUrl(p.id);
    setShareCopied(false);
    setShareModal({
      title: `COUTURE D'OR Certificate — ${p.name}`,
      text: `Official COUTURE D'OR Certificate of Participation for ${p.name} (${p.category}) — ID: ${p.certId}`,
      url,
    });
  };

  const handleUpdateParticipant = (id: string, patch: Partial<Participant>) => {
    setParticipants((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const handleUpdateGallery = (participantId: string, gallery: string[]) => {
    handleUpdateParticipant(participantId, { gallery });
    showToast('Portfolio photos updated!');
  };

  const handleUpdateCertSettings = (patch: Partial<CertificateSettings>) => {
    setCertSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleUpdateFee = (category: string, fee: number) => {
    setRegistrationFees((prev) => ({ ...prev, [category]: fee }));
  };

  const handleParticipantLoginByLookup = (query: string): boolean => {
    const clean = query.trim().toLowerCase();
    const digitsOnly = clean.replace(/\D/g, '');
    const found = participants.find((p) => {
      if (p.certId.toLowerCase() === clean) return true;
      if (p.email.toLowerCase() === clean) return true;
      if (digitsOnly && p.phone && p.phone.replace(/\D/g, '') === digitsOnly) return true;
      return false;
    });
    if (!found) return false;
    setCurrentUserParticipantId(found.id);
    showToast(`Signed in as ${found.name}!`);
    return true;
  };

  const handleAddAdminTrack = (track: AdminMusicTrack) => {
    setAdminTracks((prev) => [track, ...prev]);
  };

  const handleDeleteAdminTrack = (id: string) => {
    setAdminTracks((prev) => {
      const found = prev.find((t) => t.id === id);
      if (found) URL.revokeObjectURL(found.url);
      return prev.filter((t) => t.id !== id);
    });
  };

  const handleUploadVideo = async (
    file: File,
    meta: {
      title: string;
      category: VideoItem['category'];
      description: string;
      thumbnail: string;
      duration: string;
      objectUrl: string;
    },
  ) => {
    const videoBlobKey = `reel-video-${Date.now()}`;
    await saveVideoBlob(videoBlobKey, file);
    const activeUser = currentUserParticipantId
      ? participants.find((p) => p.id === currentUserParticipantId)
      : null;

    const newItem: VideoItem = {
      id: `uv-${Date.now()}`,
      title: meta.title,
      category: meta.category,
      thumbnail: meta.thumbnail,
      duration: meta.duration,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      views: 'New',
      description: meta.description,
      videoUrl: meta.objectUrl,
      videoBlobKey,
      isUploaded: true,
      uploadedBy: activeUser?.name,
    };
    setUploadedVideos((prev) => [newItem, ...prev]);
  };

  const handleDeleteUploadedVideo = (id: string) => {
    setUploadedVideos((prev) => {
      const found = prev.find((v) => v.id === id);
      if (found?.videoUrl) URL.revokeObjectURL(found.videoUrl);
      if (found?.videoBlobKey) void deleteVideoBlob(found.videoBlobKey);
      return prev.filter((v) => v.id !== id);
    });
    showToast('Uploaded video removed.');
  };

  const handleUpdateParticipantVideo = async (
    participantId: string,
    file: File | null,
    videoUrl?: string,
    videoName?: string,
  ) => {
    const target = participants.find((p) => p.id === participantId);
    if (!file) {
      if (target?.videoUrl) URL.revokeObjectURL(target.videoUrl);
      if (target?.videoBlobKey) await deleteVideoBlob(target.videoBlobKey);
      handleUpdateParticipant(participantId, {
        videoUrl: undefined,
        videoBlobKey: undefined,
        videoName: undefined,
      });
      showToast('Profile video removed.');
      return;
    }
    const videoBlobKey = `profile-video-${participantId}-${Date.now()}`;
    await saveVideoBlob(videoBlobKey, file);
    handleUpdateParticipant(participantId, {
      videoUrl,
      videoBlobKey,
      videoName: videoName || file.name,
    });
    showToast('Profile video uploaded!');
  };

  const handleRegistrationComplete = (payload: RegistrationPayload) => {
    void triggerHaptic('success');
    setBurstKey((k) => k + 1);
    setRegistrationSuccess(payload);

    const normalizedCategory: ParticipantCategory =
      payload.category === 'Fashion Designer'
        ? 'Designer'
        : payload.category === 'Fashion'
          ? 'Fashion'
          : 'Model';

    const newId = `reg-${Date.now()}`;
    const uploadedMain =
      payload.photoUrl || payload.galleryUrls?.[0] || '/assets/extracted/p-selina.jpg';
    const mergedGallery = Array.from(
      new Set([uploadedMain, ...(payload.galleryUrls || [])].filter(Boolean)),
    ).slice(0, 4);

    const newParticipant: Participant = {
      id: newId,
      name: payload.fullName,
      category: normalizedCategory,
      image: uploadedMain,
      certificatePhoto: uploadedMain,
      certificateLocation: payload.city,
      certificateIssued: certSettings.autoIssueOnRegister,
      isUserRegistered: true,
      registrationCategory: payload.category,
      categoryDetails: payload.categoryDetails,
      videoUrl: payload.videoUrl,
      videoBlobKey: payload.videoBlobKey,
      videoName: payload.videoName,
      feePaid: payload.feePaid,
      paymentMethod: payload.paymentMethod,
      registeredAt: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
      age: Number(payload.age.split('–')[0]) || 22,
      height: payload.height || '5.7 ft',
      city: payload.city,
      email: payload.email,
      phone: payload.phone,
      quote: payload.message || "Proud participant of COUTURE D'OR 2026.",
      about:
        payload.message ||
        `${payload.fullName} is a registered ${payload.category} participant for COUTURE D'OR 2026 from ${payload.city}.`,
      votes: 1,
      likes: 0,
      gallery: mergedGallery,
      certId: payload.certId,
    };

    // Privacy: registration details are stored for Admin Studio Inbox only;
    // NEVER leak applicant name / details to public header notifications.
    setParticipants((prev) => [newParticipant, ...prev]);
    setCurrentUserParticipantId(newId);
    setSelectedParticipantId(newId);
  };

  const sendChatMessage = (textOverride?: string) => {
    const text = (textOverride ?? chatInput).trim();
    if (!text) return;
    setChatMessages((prev) => [...prev, { from: 'user', text }]);
    setChatInput('');
    const lower = text.toLowerCase();
    let reply =
      'Thank you for reaching out! Our concierge team has logged your query. You can also reach us on WhatsApp at +91 7088612003.';
    if (lower.includes('register') || lower.includes('fee')) {
      reply =
        'Registration fees start from ₹1,000/- depending on your category (Model, Fashion Designer, Fashion, Talent, Others). Pay securely via Razorpay, UPI, PhonePe, Paytm, Visa, Mastercard, or PayPal!';
    } else if (lower.includes('vote') || lower.includes('result')) {
      reply =
        'You can vote for any contestant from the Live Voting screen. Votes reflect instantly in the Final Results leaderboard!';
    } else if (lower.includes('cert')) {
      reply =
        'Registered participants can view their private Certificate of Participation inside My Certificate once issued by the COUTURE D\'OR Admin.';
    }
    window.setTimeout(() => {
      setChatMessages((prev) => [...prev, { from: 'team', text: reply }]);
    }, 450);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const activeParticipant =
    participants.find((p) => p.id === selectedParticipantId) || participants[0];
  const ownParticipant = currentUserParticipantId
    ? participants.find((p) => p.id === currentUserParticipantId) || null
    : null;

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return (
          <HomeScreen
            participants={participants}
            ownParticipant={ownParticipant}
            unreadCount={unreadCount}
            onNavigate={navigate}
            onSelectParticipant={handleSelectParticipant}
            onOpenMenu={() => setMenuOpen(true)}
            onOpenNotifications={() => setNotifOpen(true)}
            onOpenSplash={() => setSplashOpen(true)}
          />
        );
      case 'participants':
        return (
          <ParticipantsScreen
            participants={participants}
            unreadCount={unreadCount}
            onBack={goBack}
            onNavigate={navigate}
            onSelectParticipant={handleSelectParticipant}
            onOpenNotifications={() => setNotifOpen(true)}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            participant={activeParticipant}
            isOwnProfile={Boolean(ownParticipant && activeParticipant.id === ownParticipant.id)}
            activeFrameId={activeFrameId}
            customFramePng={customFramePng}
            liked={likedIds.includes(activeParticipant.id)}
            voted={votedIds.includes(activeParticipant.id)}
            unreadCount={unreadCount}
            onBack={goBack}
            onToggleLike={handleToggleLike}
            onVote={handleVote}
            onShare={handleShareParticipant}
            onOpenCertificate={() => navigate('certificate')}
            onOpenPhoto={(image, title) => setLightbox({ image, title })}
            onUpdateGallery={handleUpdateGallery}
            onUpdateVideo={handleUpdateParticipantVideo}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
          />
        );
      case 'voting':
        return (
          <VotingScreen
            participants={participants}
            votedIds={votedIds}
            unreadCount={unreadCount}
            onBack={goBack}
            onVote={handleVote}
            onSelectParticipant={handleSelectParticipant}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
          />
        );
      case 'results':
        return (
          <ResultsScreen
            participants={participants}
            unreadCount={unreadCount}
            onOpenMenu={() => setMenuOpen(true)}
            onSelectParticipant={handleSelectParticipant}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
          />
        );
      case 'awards':
        return (
          <AwardsScreen
            awards={awards}
            unreadCount={unreadCount}
            onBack={goBack}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
          />
        );
      case 'events':
        return (
          <EventsScreen
            unreadCount={unreadCount}
            onOpenMenu={() => setMenuOpen(true)}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
          />
        );
      case 'register':
        return (
          <RegisterScreen
            activeFrameId={activeFrameId}
            customFramePng={customFramePng}
            registrationFees={registrationFees}
            onBack={goBack}
            onComplete={handleRegistrationComplete}
            onNavigate={navigate}
          />
        );
      case 'certificate':
        return (
          <CertificateScreen
            ownParticipant={ownParticipant}
            certSettings={certSettings}
            unreadCount={unreadCount}
            onOpenMenu={() => setMenuOpen(true)}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
            onLoginByLookup={handleParticipantLoginByLookup}
            onShareCertificate={handleShareCertificate}
            onToast={showToast}
          />
        );
      case 'jury':
        return (
          <JuryScreen
            unreadCount={unreadCount}
            onOpenMenu={() => setMenuOpen(true)}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
          />
        );
      case 'sponsors':
        return (
          <SponsorsScreen
            unreadCount={unreadCount}
            onBack={goBack}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
          />
        );
      case 'gallery':
        return (
          <GalleryScreen
            unreadCount={unreadCount}
            onOpenMenu={() => setMenuOpen(true)}
            onOpenPhoto={(image, title, subtitle) => setLightbox({ image, title, subtitle })}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
          />
        );
      case 'videos':
        return (
          <VideosScreen
            unreadCount={unreadCount}
            adminTracks={adminTracks}
            uploadedVideos={uploadedVideos}
            onUploadVideo={handleUploadVideo}
            onDeleteUploadedVideo={handleDeleteUploadedVideo}
            onOpenMenu={() => setMenuOpen(true)}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
            onToast={showToast}
          />
        );
      case 'support':
        return (
          <SupportScreen
            unreadCount={unreadCount}
            onOpenMenu={() => setMenuOpen(true)}
            onOpenChat={() => setChatOpen(true)}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
            onToast={showToast}
          />
        );
      case 'admin':
        return (
          <AdminPanelScreen
            participants={participants}
            currentUserParticipantId={currentUserParticipantId}
            activeFrameId={activeFrameId}
            customFramePng={customFramePng}
            certSettings={certSettings}
            registrationFees={registrationFees}
            awards={awards}
            adminTracks={adminTracks}
            uploadedVideos={uploadedVideos}
            unreadCount={unreadCount}
            onOpenMenu={() => setMenuOpen(true)}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
            onUpdateParticipant={handleUpdateParticipant}
            onUpdateCertSettings={handleUpdateCertSettings}
            onUpdateFee={handleUpdateFee}
            onUpdateAwards={setAwards}
            onSetCurrentUser={setCurrentUserParticipantId}
            onSelectFrame={setActiveFrameId}
            onUploadCustomFrame={setCustomFramePng}
            onAddAdminTrack={handleAddAdminTrack}
            onDeleteAdminTrack={handleDeleteAdminTrack}
            onUploadVideo={handleUploadVideo}
            onDeleteUploadedVideo={handleDeleteUploadedVideo}
            onToast={showToast}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen w-full luxury-stage-bg flex relative">
      <GoldStardust count={16} />
      <GoldConfettiBurst burstKey={burstKey} />

      {/* Desktop Navigation Sidebar */}
      <aside className="hidden lg:flex w-[264px] shrink-0 flex-col border-r border-[#f3c861]/30 bg-[#071a38]/96 backdrop-blur-md sticky top-0 h-screen z-10">
        <button
          type="button"
          onClick={() => setSplashOpen(true)}
          className="p-4 flex items-center gap-3 border-b border-[#f3c861]/25 hover:bg-[#f3c861]/5 transition-colors cursor-pointer text-left"
        >
          <SafeImage
            src="/assets/extracted/brand-logo-crisp.png"
            alt="Couture D'Or Emblem"
            className="w-12 h-12 rounded-xl border border-[#f5cf6e]/80 bg-white p-0.5 object-contain shrink-0"
          />
          <div className="min-w-0">
            <div
              className="gold-text text-[17px] font-bold tracking-[0.06em] truncate"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              COUTURE D&apos;OR
            </div>
            <div className="text-[10px] tracking-[0.18em] text-[#e7d4a2] truncate">
              25–26 APRIL 2026
            </div>
          </div>
        </button>

        {/* Preview Mode Switcher */}
        <div className="px-3 pt-3 pb-2">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0a2248] border border-[#f3c861]/30">
            <button
              type="button"
              onClick={() => setPreviewMode('desktop')}
              className={`py-1.5 px-2 rounded-lg text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-all ${
                previewMode === 'desktop' ? 'gold-btn' : 'text-[#e8d5a1] hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              Web Panel
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('mobile')}
              className={`py-1.5 px-2 rounded-lg text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-all ${
                previewMode === 'mobile' ? 'gold-btn' : 'text-[#e8d5a1] hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              App View
            </button>
          </div>
        </div>

        {/* Public User Screens Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-0.5">
          {USER_NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = screen === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-semibold transition-all cursor-pointer ${
                  active
                    ? 'gold-btn shadow-[0_0_16px_rgba(243,200,97,0.35)]'
                    : 'text-[#f2e2b8] hover:bg-[#f3c861]/12 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#f3c861]/20 space-y-2">
          <PWAInstallButton />
          <button
            type="button"
            onClick={() => navigate('register')}
            className="w-full gold-outline-btn rounded-full py-2.5 px-4 text-[12px] font-bold cursor-pointer"
          >
            Register for Event →
          </button>
          <button
            type="button"
            onClick={() => navigate('admin')}
            className={`w-full flex items-center justify-center gap-1.5 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
              screen === 'admin' ? 'gold-btn' : 'text-[#b5c7e6] hover:text-[#ffe99e]'
            }`}
          >
            <Lock className="w-3 h-3" />
            Admin Login (PIN)
          </button>
        </div>
      </aside>

      {/* Main Content Stage */}
      <main className="flex-1 min-w-0 w-full flex items-start justify-center lg:py-4 lg:px-5 relative z-10">
        <div
          id="couture-screen-scroll"
          className={
            previewMode === 'mobile'
              ? 'w-full lg:max-w-[430px] min-h-dvh lg:min-h-0 lg:h-[calc(100dvh-32px)] lg:max-h-[860px] lg:rounded-[40px] lg:border-[3px] lg:border-[#f3c861]/80 lg:shadow-[0_0_60px_rgba(243,200,97,0.28)] lg:overflow-y-auto overflow-x-clip flex flex-col bg-[#061630]'
              : 'w-full lg:max-w-[920px] min-h-dvh lg:min-h-[calc(100dvh-32px)] lg:rounded-[30px] lg:border lg:border-[#f3c861]/55 lg:shadow-[0_0_50px_rgba(243,200,97,0.18)] lg:overflow-y-auto overflow-x-clip flex flex-col bg-[#061630]'
          }
        >
          {renderScreen()}
        </div>
      </main>

      {/* Slide-out Menu Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#030b1a]/80 backdrop-blur-sm flex"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-[290px] max-w-[85vw] h-full bg-[#071a38] border-r-2 border-[#f3c861]/75 flex flex-col shadow-[0_0_40px_rgba(243,200,97,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 flex items-center justify-between border-b border-[#f3c861]/25">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setSplashOpen(true);
                }}
                className="flex items-center gap-2.5 cursor-pointer"
              >
                <SafeImage
                  src="/assets/extracted/brand-logo-crisp.png"
                  alt="Couture D'Or"
                  className="w-10 h-10 rounded-lg border border-[#f5cf6e] bg-white p-0.5 object-contain"
                />
                <span
                  className="gold-text text-[16px] font-bold tracking-[0.06em]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  COUTURE D&apos;OR
                </span>
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-full gold-outline-btn flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-[#fce597]" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {USER_NAV_ITEMS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigate(id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold cursor-pointer ${
                    screen === id ? 'gold-btn' : 'text-[#fff1ca] hover:bg-[#f3c861]/15'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5 shrink-0" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <div className="p-3 border-t border-[#f3c861]/25 space-y-2 safe-pb">
              <PWAInstallButton />
              <button
                type="button"
                onClick={() => navigate('admin')}
                className={`w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-[11.5px] font-semibold border border-[#f3c861]/30 cursor-pointer ${
                  screen === 'admin' ? 'gold-btn' : 'text-[#b5c7e6] hover:text-[#ffe99e]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin Studio Login
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Drawer */}
      {notifOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-end p-4"
          onClick={() => setNotifOpen(false)}
        >
          <div
            className="gold-card-glow rounded-[24px] w-full max-w-sm overflow-hidden mt-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-[#f3c861]/30 flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-[#fce597]">
                <Bell className="w-4.5 h-4.5" />
                <span>Notifications</span>
              </div>
              <button
                type="button"
                onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
                className="text-[11px] font-semibold text-[#ffe89e] hover:underline cursor-pointer"
              >
                Mark all read
              </button>
            </div>
            <div className="divide-y divide-[#f3c861]/20 max-h-[360px] overflow-y-auto">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    setNotifications((prev) =>
                      prev.map((x) => (x.id === n.id ? { ...x, read: true } : x)),
                    );
                    if (n.targetScreen) navigate(n.targetScreen);
                  }}
                  className={`w-full p-3.5 text-left hover:bg-[#f3c861]/10 transition-colors cursor-pointer ${
                    n.read ? 'opacity-80' : 'bg-[#f3c861]/8'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-bold text-white">{n.title}</span>
                    <span className="text-[10px] text-[#e7d4a2] whitespace-nowrap">{n.time}</span>
                  </div>
                  <p className="text-[12px] text-[#f4e3b8] mt-1 leading-snug">{n.message}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Share Sheet Modal (Guaranteed Working Link + WhatsApp + Native System Share) */}
      {shareModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
          onClick={() => setShareModal(null)}
        >
          <div
            className="gold-card-glow rounded-[26px] max-w-sm w-full p-5 space-y-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#ffe99e] font-bold text-[15px]">
                <Share2 className="w-4.5 h-4.5 text-[#f5cf6e]" />
                <span>Share Profile Link</span>
              </div>
              <button
                type="button"
                onClick={() => setShareModal(null)}
                aria-label="Close share sheet"
                className="w-8 h-8 rounded-full gold-outline-btn flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4 text-[#fce597]" />
              </button>
            </div>

            <div className="gold-card rounded-xl p-3 space-y-1.5">
              <p className="text-[12.5px] font-bold text-white">{shareModal.text}</p>
              <p className="text-[11px] text-[#ffe599] break-all select-all">{shareModal.url}</p>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={async () => {
                  const res = await nativeShare(shareModal.title, shareModal.text, shareModal.url);
                  if (res === 'native') {
                    setShareModal(null);
                  } else {
                    setShareCopied(true);
                    showToast('Share message & link copied to clipboard!');
                  }
                }}
                className="w-full min-h-[44px] gold-btn gold-shimmer-cta rounded-full px-4 py-2.5 text-[13px] font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <Share2 className="w-4 h-4" />
                Share via Device Apps
              </button>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${shareModal.text}\n${shareModal.url}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] rounded-full border border-emerald-400/60 bg-emerald-950/60 text-emerald-200 px-4 py-2.5 text-[13px] font-bold inline-flex items-center justify-center gap-2 active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                Share on WhatsApp
              </a>

              <button
                type="button"
                onClick={async () => {
                  const ok = await copyTextSafely(`${shareModal.text}\n${shareModal.url}`);
                  if (ok) {
                    setShareCopied(true);
                    showToast('Profile link copied!');
                  } else {
                    showToast(shareModal.url);
                  }
                }}
                className="w-full min-h-[42px] gold-outline-btn rounded-full px-4 py-2 text-[12.5px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                {shareCopied ? (
                  <Check className="w-4 h-4 text-[#f5cf6e]" />
                ) : (
                  <Copy className="w-4 h-4 text-[#f5cf6e]" />
                )}
                {shareCopied ? 'Link Copied!' : 'Copy Link & Message'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Brand Emblem Splash Modal */}
      {splashOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#041126]/94 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setSplashOpen(false)}
        >
          <div className="max-w-sm w-full text-center relative" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-68 h-68 mx-auto flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full border border-dashed border-[#f5cf6e]/60 gold-spin-slow"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-[54px] bg-gradient-to-tr from-[#f5cf6e]/35 via-transparent to-[#fff4c4]/35 blur-xl"
              />
              <SafeImage
                src="/assets/extracted/brand-logo-crisp.png"
                alt="COUTURE D'OR Official Emblem"
                className="relative w-68 h-68 rounded-[44px] border-2 border-[#f5cf6e] bg-white p-4 shadow-[0_0_55px_rgba(243,200,97,0.45)] object-contain"
              />
            </div>
            <p
              className="gold-text text-[13px] tracking-[0.28em] mt-6 font-bold"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              FASHION · TALENT · EXCELLENCE
            </p>
            <button
              type="button"
              onClick={() => setSplashOpen(false)}
              className="mt-5 gold-btn gold-shimmer-cta rounded-full px-8 py-3 min-h-[46px] text-[13.5px] font-extrabold cursor-pointer active:scale-95"
            >
              Enter User Panel
            </button>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="gold-card-glow rounded-[24px] max-w-2xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black">
              <SafeImage
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full max-h-[70vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/75 border border-[#f5cf6e] text-[#fce597] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 text-center">
              <h3 className="text-[18px] font-bold text-white font-serif">{lightbox.title}</h3>
              {lightbox.subtitle && (
                <p className="text-[12px] text-[#f5cf6e] mt-1">{lightbox.subtitle}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Registration Success Modal (NO Admin Studio button or self-issue option!) */}
      {registrationSuccess && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setRegistrationSuccess(null)}
        >
          <div
            className="gold-card-glow rounded-[26px] max-w-sm w-full p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <CheckCircle2 className="w-14 h-14 text-[#f5cf6e] mx-auto mb-2" />
            <h3 className="gold-text text-[24px] font-bold font-serif">Registration Confirmed!</h3>
            <p className="text-[13px] text-[#fff3d2] mt-2 leading-relaxed">
              Welcome <strong className="text-white">{registrationSuccess.fullName}</strong>! Your
              registration for <strong>{registrationSuccess.category}</strong> via{' '}
              {registrationSuccess.paymentMethod} (₹
              {registrationSuccess.feePaid.toLocaleString('en-IN')}/-) has been submitted to the
              COUTURE D&apos;OR Admin Team.
            </p>
            <div className="mt-3 gold-card rounded-xl py-2 px-3 text-[12px] tabular-nums">
              <span className="text-[#e7d4a2]">Participant Pass ID: </span>
              <strong className="text-[#ffe599]">{registrationSuccess.certId}</strong>
            </div>
            <p className="text-[11.5px] text-[#e7d4a2] mt-2 leading-snug">
              {certSettings.autoIssueOnRegister
                ? 'Your official Certificate of Participation is now unlocked inside My Certificate.'
                : 'Your certificate will be unlocked inside My Certificate once verified and issued by Admin.'}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setRegistrationSuccess(null);
                  navigate('profile');
                }}
                className="w-full gold-btn rounded-full py-2.5 min-h-[44px] text-[13.5px] font-extrabold cursor-pointer"
              >
                View My Profile →
              </button>
              <button
                type="button"
                onClick={() => setRegistrationSuccess(null)}
                className="w-full gold-outline-btn rounded-full py-2 min-h-[42px] text-[12.5px] font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Chat Support Modal */}
      {chatOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-3"
          onClick={() => setChatOpen(false)}
        >
          <div
            className="gold-card-glow rounded-[24px] w-full max-w-md overflow-hidden flex flex-col max-h-[82vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gold-btn px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2 font-extrabold text-[14px]">
                <Headphones className="w-5 h-5" />
                <span>Couture D&apos;Or Live Support</span>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close live chat"
                className="w-7 h-7 rounded-full bg-black/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 bg-[#071a38]">
              {chatMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                    m.from === 'user'
                      ? 'ml-auto gold-btn font-semibold'
                      : 'gold-card text-[#fff3d2]'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="px-3 pt-2 pb-1 bg-[#081d3f] flex items-center gap-1.5 overflow-x-auto">
              {['Registration Fee?', 'How to Vote?', 'Certificate Help'].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendChatMessage(q)}
                  className="gold-outline-btn rounded-full px-3 py-1 text-[11px] font-semibold whitespace-nowrap cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChatMessage();
              }}
              className="p-3 bg-[#081d3f] border-t border-[#f3c861]/25 flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 rounded-full bg-[#0d2752] border border-[#f3c861]/45 px-4 py-2 text-[13px] text-white placeholder:text-[#a8bee0] focus:outline-none focus:border-[#ffe599]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-10 h-10 rounded-full gold-btn flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toast Feedback */}
      {toast && (
        <div className="toast-pop fixed bottom-24 left-1/2 z-[60] gold-btn rounded-full px-5 py-2.5 text-[12.5px] font-extrabold shadow-[0_10px_34px_rgba(243,200,97,0.55)] max-w-[92vw] flex items-center gap-2 text-center">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <OfflineIndicator />
    </div>
  );
}
