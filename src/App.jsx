import React, { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import { StartScreen } from './components/StartScreen/StartScreen';
import { WebsiteHeader } from './components/Navigation/WebsiteHeader';
import { Footer } from './components/Navigation/Footer';
import { InGameHUD } from './components/GameHUD/InGameHUD';
import { MobileControls } from './components/MobileControls/MobileControls';
import { AchievementToast } from './components/Achievements/AchievementToast';
import { ErrorBoundary } from './components/Common/ErrorBoundary';
import { NotFoundView } from './components/Common/NotFoundView';
import { eventBus } from './game/EventBus';
import { soundEngine } from './game/systems/SoundEngine';
import { achievementSystem } from './game/systems/AchievementSystem';
import { parseRoute, navigateTo, updateDocumentMeta } from './utils/router';
import { fireConfetti } from './utils/confetti';
import { setPendingStartZone } from './game/assets';
import { lazyWithRetry } from './utils/lazyWithRetry';

const GameCanvas = lazyWithRetry(() => import('./components/GameCanvas/GameCanvas').then(m => ({ default: m.GameCanvas })));
const AboutFaqModal = lazyWithRetry(() => import('./components/Modals/AboutFaqModal').then(m => ({ default: m.AboutFaqModal })));
const DevelopersModal = lazyWithRetry(() => import('./components/Developers/DevelopersModal').then(m => ({ default: m.DevelopersModal })));

const EventModal = lazyWithRetry(() => import('./components/EventModal/EventModal').then(m => ({ default: m.EventModal })));
const StatsModal = lazyWithRetry(() => import('./components/Modals/StatsModal').then(m => ({ default: m.StatsModal })));
const GalleryModal = lazyWithRetry(() => import('./components/Modals/GalleryModal').then(m => ({ default: m.GalleryModal })));
const SponsorsModal = lazyWithRetry(() => import('./components/Modals/SponsorsModal').then(m => ({ default: m.SponsorsModal })));
const ContactsModal = lazyWithRetry(() => import('./components/Modals/ContactsModal').then(m => ({ default: m.ContactsModal })));
const FastTravelModal = lazyWithRetry(() => import('./components/Modals/FastTravelModal').then(m => ({ default: m.FastTravelModal })));
const EventDirectoryModal = lazyWithRetry(() => import('./components/Modals/EventDirectoryModal').then(m => ({ default: m.EventDirectoryModal })));
const SkinsModal = lazyWithRetry(() => import('./components/Modals/SkinsModal').then(m => ({ default: m.SkinsModal })));
const KotaBotModal = lazyWithRetry(() => import('./components/Modals/KotaBotModal').then(m => ({ default: m.KotaBotModal })));
const ReverieLiveModal = lazyWithRetry(() => import('./components/Modals/ReverieLiveModal').then(m => ({ default: m.ReverieLiveModal })));
import { WarpTunnelOverlay } from './components/Arcade/WarpTunnelOverlay';
const MiniGameArcade = lazyWithRetry(() => import('./components/Arcade/MiniGameArcade').then(m => ({ default: m.MiniGameArcade })));
const ArcadeAdventureModal = lazyWithRetry(() => import('./components/Arcade/ArcadeAdventureModal').then(m => ({ default: m.ArcadeAdventureModal })));

export function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentZone, setCurrentZone] = useState('Starting Kingdom');
  const [currentZoneKey, setCurrentZoneKey] = useState('StartingKingdomScene');
  const [coinCount, setCoinCount] = useState(() => achievementSystem.getBalance());
  const [currentSkin, setCurrentSkin] = useState(() => {
    try {
      return localStorage.getItem('reverie_skin') || 'player_mario';
    } catch {
      return 'player_mario';
    }
  });

  const currentZoneRef = useRef(currentZone);
  const currentZoneKeyRef = useRef(currentZoneKey);
  const gameStartedRef = useRef(gameStarted);
  useEffect(() => {
    currentZoneRef.current = currentZone;
    currentZoneKeyRef.current = currentZoneKey;
    gameStartedRef.current = gameStarted;
  }, [currentZone, currentZoneKey, gameStarted]);

  // Modals state — streamlined & consolidated
  const [activeEvent, setActiveEvent] = useState(null);
  const [statsModalState, setStatsModalState] = useState({ open: false, tab: 'stats' });
  const [sponsorsModalState, setSponsorsModalState] = useState({ open: false, tab: 'directory' });
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [contactsOpen, setContactsOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [directoryCategory, setDirectoryCategory] = useState('all');
  const [skinsOpen, setSkinsOpen] = useState(false);
  const [liveOpen, setLiveOpen] = useState(false);
  const [arcadeOpen, setArcadeOpen] = useState(false);
  const [arcadeAdventureOpen, setArcadeAdventureOpen] = useState(false);
  const [arcadeAdventureStage, setArcadeAdventureStage] = useState(1);
  const [arcadeAdventureView, setArcadeAdventureView] = useState('world-map');
  const [kotaBotState, setKotaBotState] = useState({ open: false, zone: 'StartingKingdomScene', sceneName: 'Starting Kingdom' });
  const [warpTunnelData, setWarpTunnelData] = useState(null);
  const [aboutFaqState, setAboutFaqState] = useState({ open: false, tab: 'about' });
  const [developersOpen, setDevelopersOpen] = useState(false);
  const [notFoundPath, setNotFoundPath] = useState(null);
  const [returnToArcade, setReturnToArcade] = useState(false);

  // Proximity flags for mobile action button & HUD E prompt
  const [isPipeNear, setIsPipeNear] = useState(false);
  const [isEventNear, setIsEventNear] = useState(false);
  const [isNpcNear, setIsNpcNear] = useState(false);
  const [nearPrompt, setNearPrompt] = useState(null);

  const hasOpenModal = Boolean(
    activeEvent ||
    statsModalState.open ||
    sponsorsModalState.open ||
    galleryOpen ||
    contactsOpen ||
    mapOpen ||
    directoryOpen ||
    skinsOpen ||
    liveOpen ||
    arcadeOpen ||
    arcadeAdventureOpen ||
    kotaBotState.open ||
    aboutFaqState.open ||
    developersOpen ||
    notFoundPath ||
    warpTunnelData
  );
  const hasOpenModalRef = useRef(hasOpenModal);
  const returnToArcadeRef = useRef(returnToArcade);
  useEffect(() => {
    hasOpenModalRef.current = hasOpenModal;
    returnToArcadeRef.current = returnToArcade;
  }, [hasOpenModal, returnToArcade]);

  useEffect(() => {
    if (hasOpenModal && !gameStarted && !developersOpen) {
      const prevBodyOverflow = document.body.style.overflow;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevBodyOverflow;
        document.documentElement.style.overflow = prevHtmlOverflow;
      };
    }
  }, [hasOpenModal, gameStarted, developersOpen]);

  const closeAllModals = useCallback(() => {
    setActiveEvent(null);
    setStatsModalState(prev => ({ ...prev, open: false }));
    setGalleryOpen(false);
    setSponsorsModalState(prev => ({ ...prev, open: false }));
    setContactsOpen(false);
    setMapOpen(false);
    setDirectoryOpen(false);
    setSkinsOpen(false);
    setLiveOpen(false);
    setArcadeOpen(false);
    setArcadeAdventureOpen(false);
    setKotaBotState(prev => ({ ...prev, open: false }));
    setAboutFaqState(prev => ({ ...prev, open: false }));
    setDevelopersOpen(false);
    setNotFoundPath(null);
    setReturnToArcade(false);
  }, []);

  const applyRoute = useCallback((pathname, { push = false } = {}) => {
    const route = parseRoute(pathname);
    if (push) navigateTo(pathname);
    updateDocumentMeta(route);
    closeAllModals();

    switch (route.type) {
      case 'play':
        setPendingStartZone(null);
        gameStartedRef.current = true;
        setGameStarted(true);
        break;
      case 'events':
        setDirectoryCategory('all');
        setDirectoryOpen(true);
        break;
      case 'event':
        setActiveEvent(route.event);
        break;
      case 'schedule':
        setLiveOpen(true);
        break;
      case 'sponsors':
        achievementSystem.recordFestivalInfo();
        setSponsorsModalState({ open: true, tab: 'directory' });
        break;
      case 'gallery':
        achievementSystem.recordFestivalInfo();
        setGalleryOpen(true);
        break;
      case 'about':
      case 'faq':
      case 'team':
        setAboutFaqState({ open: true, tab: route.tab });
        break;
      case 'developers':
        setDevelopersOpen(true);
        break;
      case 'contact':
        achievementSystem.recordFestivalInfo();
        setContactsOpen(true);
        break;
      case 'arcade':
        setArcadeAdventureStage(1);
        setArcadeAdventureView('world-map');
        setArcadeAdventureOpen(true);
        break;
      case 'map':
        setMapOpen(true);
        break;
      case 'stats':
        setStatsModalState({ open: true, tab: 'stats' });
        break;
      case 'skins':
        setSkinsOpen(true);
        break;
      case 'not-found':
        setNotFoundPath(route.path);
        break;
      case 'home':
      default:
        break;
    }
  }, [closeAllModals]);

  useEffect(() => {
    applyRoute(window.location.pathname, { push: false });
    const onPopState = () => {
      applyRoute(window.location.pathname, { push: false });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [applyRoute]);

  const handleCloseToHome = useCallback(() => {
    closeAllModals();
    setWarpTunnelData(null);
    if (gameStartedRef.current) {
      navigateTo('/play');
      updateDocumentMeta({ type: 'play' });
    } else {
      navigateTo('/');
      updateDocumentMeta({ type: 'home' });
    }
  }, [closeAllModals]);

  const handleExitToMenu = useCallback(() => {
    closeAllModals();
    setWarpTunnelData(null);
    gameStartedRef.current = false;
    setGameStarted(false);
    setPendingStartZone(null);
    setIsPipeNear(false);
    setIsEventNear(false);
    setIsNpcNear(false);
    setNearPrompt(null);
    navigateTo('/');
    updateDocumentMeta({ type: 'home' });
  }, [closeAllModals]);

  const handleSelectEventWithRoute = useCallback((ev) => {
    if (!ev) return;
    closeAllModals();
    setActiveEvent(ev);
    navigateTo(`/events/${ev.id}`);
    updateDocumentMeta({ type: 'event', event: ev });
  }, [closeAllModals]);

  const handleSelectEventFromArcade = useCallback((ev) => {
    if (!ev) return;
    setReturnToArcade(true);
    setActiveEvent(ev);
    navigateTo(`/events/${ev.id}`);
    updateDocumentMeta({ type: 'event', event: ev });
  }, []);

  const handleCloseEventModal = useCallback(() => {
    if (returnToArcade) {
      setActiveEvent(null);
      setReturnToArcade(false);
      navigateTo('/arcade');
      updateDocumentMeta({ type: 'arcade' });
      return;
    }
    handleCloseToHome();
  }, [returnToArcade, handleCloseToHome]);

  const handleOpenDirectory = useCallback((cat = 'all') => {
    setDirectoryCategory(cat || 'all');
    setDirectoryOpen(true);
    navigateTo('/events');
    updateDocumentMeta({ type: 'events' });
  }, []);

  const handleOpenArcadeAdventure = useCallback((stage = 1, view = 'world-map') => {
    soundEngine.playFanfare();
    setArcadeAdventureStage(stage || 1);
    setArcadeAdventureView(view || 'world-map');
    setArcadeAdventureOpen(true);
    navigateTo('/arcade');
    updateDocumentMeta({ type: 'arcade' });
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.__openArcadeStage = handleOpenArcadeAdventure;
    }
    return () => {
      if (typeof window !== 'undefined') {
        delete window.__openArcadeStage;
      }
    };
  }, [handleOpenArcadeAdventure]);

  useEffect(() => {
    // 1. Zone change listener
    const unbindZone = eventBus.on('zone-entered', (data) => {
      const zName = data.zoneName || 'Starting Kingdom';
      const zKey = data.zoneKey || 'StartingKingdomScene';
      setCurrentZone(zName);
      setCurrentZoneKey(zKey);
      setIsPipeNear(false);
      setIsEventNear(false);
      setIsNpcNear(false);
      setNearPrompt(null);
      achievementSystem.recordZone(zKey);
    });

    // 1b. Switch zone listener to auto-start game if warping from modal
    const unbindSwitchZone = eventBus.on('switch-zone', (data) => {
      const targetKey = typeof data === 'string' ? data : data?.sceneKey;
      if (!gameStartedRef.current && targetKey) {
        setPendingStartZone(targetKey);
      }
      gameStartedRef.current = true;
      setGameStarted(true);
      navigateTo('/play');
      updateDocumentMeta({ type: 'play' });
    });

    // 2. Coin collection listener
    const unbindCoin = eventBus.on('coin-collected', () => {
      setCoinCount((prev) => {
        const next = prev + 1;
        if (next % 10 === 0) {
          soundEngine.playFanfare();
          fireConfetti({
            particleCount: 35,
            spread: 60,
            origin: { y: 0.25 },
            colors: ['#fbbf24', '#f59e0b', '#ec4899', '#06b6d4']
          });
        }
        return next;
      });
    });

    // 3. Open Event Modal / Custom Plaza & Wardrobe Kiosks
    const unbindEventModal = eventBus.on('open-event-modal', (eventData) => {
      if (eventData.customModal === 'stats') {
        achievementSystem.recordFestivalInfo();
        setStatsModalState({ open: true, tab: 'stats' });
      } else if (eventData.customModal === 'gallery') {
        achievementSystem.recordFestivalInfo();
        setGalleryOpen(true);
      } else if (eventData.customModal === 'sponsors') {
        achievementSystem.recordFestivalInfo();
        setSponsorsModalState({ open: true, tab: 'directory' });
      } else if (eventData.customModal === 'contacts') {
        achievementSystem.recordFestivalInfo();
        setContactsOpen(true);
      } else if (eventData.customModal === 'skins') {
        setSkinsOpen(true);
      } else if (eventData.customModal === 'arcade' || eventData.customModal === 'arcade-adventure') {
        handleOpenArcadeAdventure(1);
      } else if (eventData.customModal === 'leaderboard') {
        setStatsModalState({ open: true, tab: 'leaderboard' });
      } else if (eventData.customModal === 'rewards') {
        setSponsorsModalState({ open: true, tab: 'directory' });
      } else {
        setActiveEvent(eventData);
      }
    });

    // 3b. Direct Arcade & Hub Modal triggers from in-game pipes
    const unbindOpenArcade = eventBus.on('open-arcade-modal', (data) => {
      handleOpenArcadeAdventure(data?.stage || 1, data?.view || 'world-map');
    });

    const unbindOpenHub = eventBus.on('open-fast-travel-modal', () => {
      setMapOpen(true);
    });

    // 4. Kota Bot dialogue trigger
    const unbindKotaBot = eventBus.on('open-kota-dialogue', (data) => {
      setKotaBotState({
        open: true,
        zone: data.zone || currentZoneKeyRef.current,
        sceneName: data.sceneName || currentZoneRef.current
      });
    });

    // 5. Open Achievements Modal -> Integrated into StatsModal Quests Tab
    const unbindAchievements = eventBus.on('open-achievements-modal', () => {
      setStatsModalState({ open: true, tab: 'quests' });
    });

    // 6. Proximity detection listeners (guard clearing so adjacent prompts aren't clobbered)
    const unbindPipeNear = eventBus.on('pipe-near', (data) => {
      setIsPipeNear(data.near);
      setNearPrompt((prev) =>
        data.near
          ? { type: 'pipe', label: data.destination || 'Enter Stage' }
          : prev?.type === 'pipe'
            ? null
            : prev
      );
    });

    const unbindPortalNear = eventBus.on('event-portal-near', (data) => {
      setIsEventNear(data.near);
      setNearPrompt((prev) =>
        data.near
          ? { type: 'event', label: data.event?.title || 'Open Details' }
          : prev?.type === 'event'
            ? null
            : prev
      );
    });

    const unbindNpcNear = eventBus.on('npc-near', (data) => {
      setIsNpcNear(data.near);
      setNearPrompt((prev) =>
        data.near
          ? { type: 'npc', label: 'Talk to Kota Bot' }
          : prev?.type === 'npc'
            ? null
            : prev
      );
    });

    const unbindCoinBalance = eventBus.on('coin-balance-updated', (newBal) => {
      setCoinCount(newBal);
    });

    const unbindWarp = eventBus.on('warp-tunnel-active', (data) => {
      setWarpTunnelData(data);
    });

    // Global ESC Key Close Handler for all modals
    const handleGlobalKeyDown = (e) => {
      if (e.key === 'Escape' && !e.defaultPrevented && hasOpenModalRef.current) {
        if (returnToArcadeRef.current) {
          setActiveEvent(null);
          setReturnToArcade(false);
          navigateTo('/arcade');
          updateDocumentMeta({ type: 'arcade' });
        } else {
          handleCloseToHome();
        }
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);

    return () => {
      unbindZone();
      unbindSwitchZone();
      unbindCoin();
      unbindCoinBalance();
      unbindEventModal();
      unbindKotaBot();
      unbindAchievements();
      unbindPipeNear();
      unbindPortalNear();
      unbindNpcNear();
      if (unbindOpenArcade) unbindOpenArcade();
      if (unbindOpenHub) unbindOpenHub();
      if (unbindWarp) unbindWarp();
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [handleCloseToHome, handleOpenArcadeAdventure]);

  return (
    <div className={`relative w-full ${gameStarted ? 'h-[100dvh] overflow-hidden' : 'min-h-[100dvh] overflow-x-clip'} bg-[#06030e] flex flex-col select-none`}>
      {/* Real-Time Achievement Unlock Toasts */}
      <AchievementToast />

      {/* LAYER 1: Unified Website Header (hidden on short phone landscape during gameplay for extra vertical space) */}
      <div className={gameStarted ? 'hide-on-short-landscape' : undefined}>
        <WebsiteHeader
          onGoHome={handleCloseToHome}
          onOpenDirectory={() => handleOpenDirectory('all')}
          onOpenLive={() => applyRoute('/schedule', { push: true })}
          onOpenGallery={() => applyRoute('/gallery', { push: true })}
          onOpenSponsors={() => applyRoute('/sponsors', { push: true })}
          onOpenAboutFaq={() => applyRoute('/about', { push: true })}
          onOpenTeam={() => applyRoute('/team', { push: true })}
          onOpenDevelopers={() => applyRoute('/developers', { push: true })}
          onOpenContacts={() => applyRoute('/contact', { push: true })}
          onOpenMap={() => applyRoute('/map', { push: true })}
          onOpenArcade={() => handleOpenArcadeAdventure(1)}
          activeRoute={developersOpen ? 'developers' : aboutFaqState.open ? aboutFaqState.tab : ''}
        />
      </div>

      {/* LAYER 2: Main Viewport (StartScreen + Footer when browsing; GameCanvas only when playing) */}
      <div className={`relative flex-1 min-h-0 w-full ${gameStarted ? 'overflow-hidden' : 'flex flex-col'} bg-[#0a0614]`}>
        {gameStarted && (
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-purple-200 font-display text-sm">Loading Pixelverse World...</div>}>
            <GameCanvas />
          </Suspense>
        )}

        {/* LAYER 3: In-Game Floating HUD & Touch Controls (When playing) */}
        {gameStarted && (
          <>
            <InGameHUD 
              currentZone={currentZone} 
              coinCount={coinCount} 
              nearPrompt={nearPrompt}
              onOpenQuests={() => setStatsModalState({ open: true, tab: 'quests' })}
              onExitGame={handleExitToMenu}
            />

            {/* Touch Controls (Mobile Only) */}
            <MobileControls 
              onOpenDirectory={() => handleOpenDirectory('all')}
              onOpenMap={() => applyRoute('/map', { push: true })}
              isPipeNear={isPipeNear}
              isEventNear={isEventNear}
              isNpcNear={isNpcNear}
            />
          </>
        )}

        {/* Meet the Dev Squad — rendered in normal flow directly below header (zero homepage bleed!) */}
        {!gameStarted && developersOpen && (
          <Suspense fallback={<div className="w-full min-h-[calc(100dvh-4rem)] flex items-center justify-center bg-[#060417] text-yellow-300 font-['Press_Start_2P',monospace] text-xs">LOADING DEV SQUAD...</div>}>
            <DevelopersModal
              coinCount={coinCount}
              onNavigate={(p) => applyRoute(p, { push: true })}
              onClose={handleCloseToHome}
            />
          </Suspense>
        )}

        {/* Start Screen & Persistent Footer (when browsing without game or Developers page) */}
        {!gameStarted && !developersOpen && (
          <>
            <StartScreen 
              isModalOpen={hasOpenModal}
              onStart={() => {
                setPendingStartZone(null);
                gameStartedRef.current = true;
                setGameStarted(true);
                navigateTo('/play');
                updateDocumentMeta({ type: 'play' });
              }} 
              onSelectKingdom={(sceneKey) => {
                setPendingStartZone(sceneKey || 'StartingKingdomScene');
                gameStartedRef.current = true;
                setGameStarted(true);
                navigateTo('/play');
                updateDocumentMeta({ type: 'play' });
              }}
              onOpenDirectory={() => handleOpenDirectory('all')}
              onOpenMap={() => applyRoute('/map', { push: true })}
              onOpenSkins={() => applyRoute('/skins', { push: true })}
              onOpenBot={() => setKotaBotState({ open: true, zone: currentZoneKey, sceneName: currentZone })}
              onOpenStats={() => applyRoute('/stats', { push: true })}
              onOpenLive={() => applyRoute('/schedule', { push: true })}
              onOpenArcade={() => handleOpenArcadeAdventure(1)}
            />
            <Footer onNavigate={(path) => applyRoute(path, { push: true })} />
          </>
        )}
      </div>

      {/* =================================================================== */}
      {/* MODAL OVERLAYS (Streamlined & Lazy-Loaded)                          */}
      {/* =================================================================== */}
      <ErrorBoundary
        isModal
        label="Modal View"
        onReturnHome={handleCloseToHome}
      >
      <Suspense fallback={null}>

      {/* 1. Event Dossier Modal */}
      {activeEvent && (
        <div className={returnToArcade ? 'relative z-60' : undefined}>
          <EventModal
            event={activeEvent}
            isInGame={gameStarted || returnToArcade}
            onClose={handleCloseEventModal}
          />
        </div>
      )}

      {/* 2. Unified Stats & Leaderboard Modal (Stats, Scores, Quests, Impact) */}
      {statsModalState.open && (
        <StatsModal
          initialTab={statsModalState.tab}
          onClose={handleCloseToHome}
        />
      )}

      {/* 3. Past Glimpses Historical Festival Photo Gallery */}
      {galleryOpen && (
        <GalleryModal
          onClose={handleCloseToHome}
        />
      )}

      {/* 4. Unified Sponsors + Arcade + Rewards Hub */}
      {sponsorsModalState.open && (
        <SponsorsModal
          initialTab={sponsorsModalState.tab}
          onClose={handleCloseToHome}
        />
      )}

      {/* 5. Festival Secretariat & Core Committee Contacts */}
      {contactsOpen && (
        <ContactsModal
          onClose={handleCloseToHome}
        />
      )}

      {/* 6. Hero Avatar Wardrobe */}
      {skinsOpen && (
        <SkinsModal
          currentSkin={currentSkin}
          onSelectSkin={(skinId) => {
            setCurrentSkin(skinId);
            try {
              localStorage.setItem('reverie_skin', skinId);
            } catch {}
          }}
          onClose={handleCloseToHome}
        />
      )}

      {/* 7. Interactive World Map & Games Hub */}
      {mapOpen && (
        <FastTravelModal 
          currentZoneKey={currentZoneKey}
          onClose={handleCloseToHome} 
          _onOpenDirectory={() => handleOpenDirectory('all')}
          onSelectEvent={handleSelectEventWithRoute}
          onOpenArcade={() => handleOpenArcadeAdventure(1)}
          onOpenMiniGames={() => {
            setMapOpen(false);
            setArcadeOpen(true);
          }}
        />
      )}

      {/* 8. Comprehensive Event Directory (Grid + Arena) */}
      {directoryOpen && (
        <EventDirectoryModal
          initialCategory={directoryCategory}
          onSelectEvent={handleSelectEventWithRoute}
          onClose={handleCloseToHome}
        />
      )}

      {/* 9. Interactive Kota Bot Companion Guide Dialogue */}
      {kotaBotState.open && (
        <KotaBotModal
          currentZone={kotaBotState.sceneName || kotaBotState.zone}
          onClose={() => setKotaBotState(prev => ({ ...prev, open: false }))}
          onOpenDirectory={(cat) => {
            setKotaBotState(prev => ({ ...prev, open: false }));
            handleOpenDirectory(cat || 'all');
          }}
          onOpenMap={() => applyRoute('/map', { push: true })}
          onOpenAchievements={() => {
            setKotaBotState(prev => ({ ...prev, open: false }));
            setStatsModalState({ open: true, tab: 'quests' });
          }}
        />
      )}

      {/* 10. REVERIE LIVE Schedule (Timeline & Circuit) */}
      {liveOpen && (
        <ReverieLiveModal
          onClose={handleCloseToHome}
          onSelectEvent={handleSelectEventWithRoute}
        />
      )}

      {/* 11. Retro Mini-Game Arcade Hub */}
      {arcadeOpen && (
        <MiniGameArcade
          onClose={handleCloseToHome}
          onOpenRewards={() => applyRoute('/sponsors', { push: true })}
          onSkipToSponsors={() => applyRoute('/sponsors', { push: true })}
        />
      )}

      {/* 12. Flagship 5-Stage Retro Arcade Festival Adventure */}
      {arcadeAdventureOpen && (
        <ArcadeAdventureModal
          initialStage={arcadeAdventureStage}
          initialView={arcadeAdventureView}
          isInGame={gameStarted}
          isEventOpen={Boolean(activeEvent)}
          onClose={handleCloseToHome}
          onMainMenu={handleExitToMenu}
          onSelectEvent={handleSelectEventFromArcade}
          onOpenFullDirectory={() => handleOpenDirectory('all')}
          onOpenRewards={() => applyRoute('/sponsors', { push: true })}
        />
      )}

      {/* 13. About / FAQ / Team Modal */}
      {aboutFaqState.open && (
        <AboutFaqModal
          initialTab={aboutFaqState.tab}
          onNavigate={(p) => navigateTo(p)}
          onClose={handleCloseToHome}
        />
      )}

      {/* 13b. Meet the Dev Squad Overlay (only when opened while inside the Phaser game) */}
      {gameStarted && developersOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-clip overscroll-contain bg-[#060417]">
          <DevelopersModal
            coinCount={coinCount}
            onNavigate={(p) => applyRoute(p, { push: true })}
            onClose={handleCloseToHome}
          />
        </div>
      )}

      {/* 14. Themed 404 View */}
      {notFoundPath && (
        <NotFoundView
          path={notFoundPath}
          onGoHome={handleCloseToHome}
          onExploreEvents={() => handleOpenDirectory('all')}
        />
      )}

      {/* 15. Retro Hyperspace Warp Tunnel Transition */}
      {warpTunnelData && (
        <WarpTunnelOverlay
          data={warpTunnelData}
          onComplete={() => setWarpTunnelData(null)}
        />
      )}
      </Suspense>
      </ErrorBoundary>
    </div>
  );
}

export default App;
