import React, { useEffect, useState } from 'react';
import {
  Award,
  Bell,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Handshake,
  Headphones,
  Home,
  Image as ImageIcon,
  Monitor,
  PlaySquare,
  Scale,
  Send,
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
  INITIAL_NOTIFICATIONS,
  INITIAL_PARTICIPANTS,
  type AdminMusicTrack,
  type NotificationItem,
  type Participant,
  type ParticipantCategory,
  type ProfileFrameId,
  type ScreenId,
} from './data/coutureData';
import { SafeImage } from './components/CoutureChrome';
import { GoldConfettiBurst, GoldStardust } from './components/LuxuryEffects';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { initNativeShell, nativeShare, triggerHaptic } from './utils/nativeBridge';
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

const ALL_NAV_ITEMS: NavEntry[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'participants', label: 'Participants', icon: Users },
  { id: 'profile', label: 'Participant Profile', icon: User },
  { id: 'voting', label: 'Live Voting', icon: Vote },
  { id: 'results', label: 'Results Podium', icon: Star },
  { id: 'awards', label: 'Awards & Prizes', icon: Trophy },
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'register', label: 'Registration Form', icon: ClipboardList },
  { id: 'certificate', label: 'Certificate', icon: Award },
  { id: 'jury', label: 'Jury Panel', icon: Scale },
  { id: 'sponsors', label: 'Sponsors', icon: Handshake },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'videos', label: 'Videos', icon: PlaySquare },
  { id: 'support', label: 'Support', icon: Headphones },
  { id: 'admin', label: 'Admin Studio', icon: ShieldCheck },
];

const STORAGE_KEY = 'couture_dor_prototype_v3';

interface StoredState {
  votesById: Record<string, number>;
  votedIds: string[];
  likedIds: string[];
  activeFrameId: ProfileFrameId;
  customFramePng: string | null;
  currentUserParticipantId: string | null;
  participantPatches: Record<string, Partial<Participant>>;
  registeredParticipants: Participant[];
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
  const [activeFrameId, setActiveFrameId] = useState<ProfileFrameId>('royal-baroque');
  const [customFramePng, setCustomFramePng] = useState<string | null>(null);
  const [adminTracks, setAdminTracks] = useState<AdminMusicTrack[]>([]);

  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [splashOpen, setSplashOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ image: string; title: string; subtitle?: string } | null>(null);
  const [registrationSuccess, setRegistrationSuccess] = useState<RegistrationPayload | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);

  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ from: 'team' | 'user'; text: string }[]>([
    {
      from: 'team',
      text: "Welcome to COUTURE D'OR Support! How can we assist you with registration, voting, or your certificate today?",
    },
  ]);

  // Restore saved prototype state from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as Partial<StoredState>;
      const extras = Array.isArray(saved.registeredParticipants) ? saved.registeredParticipants : [];
      const patches = saved.participantPatches || {};
      const votesById = saved.votesById || {};

      setParticipants(() => {
        const base = [...INITIAL_PARTICIPANTS, ...extras];
        return base.map((p) => {
          const patch = patches[p.id];
          const v = votesById[p.id];
          return {
            ...p,
            ...(patch || {}),
            votes: typeof v === 'number' ? v : (patch?.votes ?? p.votes),
          };
        });
      });

      if (Array.isArray(saved.votedIds)) setVotedIds(saved.votedIds);
      if (Array.isArray(saved.likedIds)) setLikedIds(saved.likedIds);
      if (saved.activeFrameId) setActiveFrameId(saved.activeFrameId);
      if (typeof saved.customFramePng === 'string' || saved.customFramePng === null) {
        setCustomFramePng(saved.customFramePng);
      }
      if (typeof saved.currentUserParticipantId === 'string' || saved.currentUserParticipantId === null) {
        setCurrentUserParticipantId(saved.currentUserParticipantId);
      }
    } catch {
      // Ignore storage errors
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
          registeredParticipants.push(p);
        } else {
          participantPatches[p.id] = {
            name: p.name,
            category: p.category,
            certId: p.certId,
            certificateIssued: p.certificateIssued,
            certificateLocation: p.certificateLocation,
            certificatePhoto: p.certificatePhoto,
          };
        }
      }

      const payload: StoredState = {
        votesById,
        votedIds,
        likedIds,
        activeFrameId,
        customFramePng,
        currentUserParticipantId,
        participantPatches,
        registeredParticipants,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors (e.g. quota exceeded with very large uploaded images)
    }
  }, [
    participants,
    votedIds,
    likedIds,
    activeFrameId,
    customFramePng,
    currentUserParticipantId,
  ]);

  // Wire native Android StatusBar, SplashScreen, and hardware Back Button
  useEffect(() => {
    return initNativeShell(() => {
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
  }, [lightbox, chatOpen, splashOpen, registrationSuccess, notifOpen, menuOpen, history, screen]);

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

  const handleShareParticipant = async (p: Participant) => {
    void triggerHaptic('light');
    const result = await nativeShare(
      `COUTURE D'OR — ${p.name}`,
      `Vote for ${p.name} (${p.category}) at COUTURE D'OR 2026!`,
    );
    if (result === 'clipboard') {
      showToast(`Copied share text for ${p.name}!`);
    } else if (result === 'failed') {
      showToast(`Ready to share ${p.name}'s profile!`);
    }
  };

  const handleUpdateParticipant = (id: string, patch: Partial<Participant>) => {
    setParticipants((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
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
    const uploadedImg = payload.photoUrl || '/assets/extracted/p-selina.jpg';
    const newParticipant: Participant = {
      id: newId,
      name: payload.fullName,
      category: normalizedCategory,
      image: uploadedImg,
      certificatePhoto: uploadedImg,
      certificateLocation: payload.city,
      certificateIssued: false,
      isUserRegistered: true,
      age: Number(payload.age.split('–')[0]) || 22,
      height: payload.height || '5.7 ft',
      city: payload.city,
      email: payload.email,
      phone: payload.phone,
      quote: payload.message || 'Proud participant of COUTURE D\'OR 2026.',
      about:
        payload.message ||
        `${payload.fullName} is a registered ${payload.category} participant for COUTURE D'OR 2026 from ${payload.city}.`,
      votes: 1,
      likes: 0,
      gallery: [uploadedImg],
      certId: payload.certId,
    };

    setParticipants((prev) => [newParticipant, ...prev]);
    setCurrentUserParticipantId(newId);
    setSelectedParticipantId(newId);

    setNotifications((prev) => [
      {
        id: `reg-${Date.now()}`,
        title: 'Registration Confirmed!',
        message: `Welcome ${payload.fullName}! ID ${payload.certId} registered. Certificate awaits Admin issuance.`,
        time: 'Just now',
        read: false,
        targetScreen: 'profile',
      },
      ...prev,
    ]);
  };

  const sendChatMessage = (textOverride?: string) => {
    const text = (textOverride ?? chatInput).trim();
    if (!text) return;
    setChatMessages((prev) => [...prev, { from: 'user', text }]);
    setChatInput('');
    const lower = text.toLowerCase();
    let reply =
      "Thank you for reaching out! Our concierge team has logged your query. You can also reach us on WhatsApp at +91 7088612003.";
    if (lower.includes('register') || lower.includes('fee')) {
      reply =
        'Registration for Couture D\'Or 2026 is ₹1,000/- via Razorpay, UPI, PhonePe, Paytm, Visa, Mastercard, or PayPal. Tap Registration Form in the menu to complete it!';
    } else if (lower.includes('vote') || lower.includes('result')) {
      reply =
        'You can vote for any contestant from the Live Voting screen. Votes reflect instantly in the Final Results leaderboard!';
    } else if (lower.includes('cert')) {
      reply =
        'Open the Certificate screen to personalize your black-and-gold Certificate of Participation with QR verification and print or save it as PDF.';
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
            onBack={goBack}
            onComplete={handleRegistrationComplete}
            onNavigate={navigate}
          />
        );
      case 'certificate':
        return (
          <CertificateScreen
            ownParticipant={ownParticipant}
            unreadCount={unreadCount}
            onOpenMenu={() => setMenuOpen(true)}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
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
            onOpenMenu={() => setMenuOpen(true)}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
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
            adminTracks={adminTracks}
            unreadCount={unreadCount}
            onOpenMenu={() => setMenuOpen(true)}
            onNavigate={navigate}
            onOpenNotifications={() => setNotifOpen(true)}
            onUpdateParticipant={handleUpdateParticipant}
            onSetCurrentUser={setCurrentUserParticipantId}
            onSelectFrame={setActiveFrameId}
            onUploadCustomFrame={setCustomFramePng}
            onAddAdminTrack={handleAddAdminTrack}
            onDeleteAdminTrack={handleDeleteAdminTrack}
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

        {/* All Screens Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-0.5">
          {ALL_NAV_ITEMS.map(({ id, label, icon: Icon }) => {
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
              {ALL_NAV_ITEMS.map(({ id, label, icon: Icon }) => (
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

      {/* Brand Emblem Splash Modal (WA0019) */}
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

      {/* Registration Success Modal */}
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
              {registrationSuccess.paymentMethod} (₹1,000/-) is complete.
            </p>
            <div className="mt-3 gold-card rounded-xl py-2 px-3 text-[12px] tabular-nums">
              <span className="text-[#e7d4a2]">Participant Pass ID: </span>
              <strong className="text-[#ffe599]">{registrationSuccess.certId}</strong>
            </div>
            <p className="text-[11.5px] text-[#e7d4a2] mt-2 leading-snug">
              Your certificate will appear privately in your profile once issued by the COUTURE D&apos;OR Admin.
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
                onClick={() => {
                  setRegistrationSuccess(null);
                  navigate('admin');
                }}
                className="w-full gold-outline-btn rounded-full py-2 min-h-[42px] text-[12.5px] font-semibold cursor-pointer"
              >
                Open Admin Studio (Issue Cert)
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
