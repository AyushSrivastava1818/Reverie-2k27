import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2, VolumeX, Maximize2, Minimize2, List,
  Image as ImageIcon, HeartHandshake, Phone,
  Menu, X, Radio, Gamepad2, HelpCircle, Users, Compass, Code2
} from 'lucide-react';
import { soundEngine } from '../../game/systems/SoundEngine';
import { eventBus } from '../../game/EventBus';

export function WebsiteHeader({
  onGoHome,
  onOpenDirectory,
  onOpenLive,
  onOpenGallery,
  onOpenSponsors,
  onOpenAboutFaq,
  onOpenTeam,
  onOpenDevelopers,
  onOpenContacts,
  onOpenArcade,
  onOpenMap,
  activeRoute = ''
}) {
  const [muted, setMuted] = useState(soundEngine.muted);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const hamburgerRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    const unbindSound = eventBus.on('sound-mute-changed', (nextMuted) => {
      setMuted(nextMuted);
    });
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      unbindSound?.();
    };
  }, []);

  // Focus trap, body scroll lock & Escape handling for mobile overlay drawer
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const drawerEl = drawerRef.current;
    const focusables = drawerEl
      ? Array.from(drawerEl.querySelectorAll('button, a, [tabindex]:not([tabindex="-1"])'))
      : [];
    if (focusables.length > 0) {
      focusables[0].focus();
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setMobileMenuOpen(false);
        hamburgerRef.current?.focus();
      } else if (e.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [mobileMenuOpen]);

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next, { explicit: true });
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => { });
      setIsFullscreen(true);
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => { });
      setIsFullscreen(false);
    }
  };

  const handleNavClick = (callback) => {
    if (!callback) return;
    soundEngine.playBlip();
    setMobileMenuOpen(false);
    callback();
  };

  // Unified desktop + mobile navigation in requested order with high-visibility colors & hover lift
  const NAV_ITEMS = [
    {
      label: 'Pixelverse Map',
      icon: Compass,
      color: 'text-yellow-300',
      border: 'border-yellow-400/80 hover:border-yellow-300 bg-yellow-950/80 hover:bg-yellow-900/85 text-white hover:shadow-[0_0_12px_rgba(250,204,21,0.45)]',
      action: onOpenMap
    },
    {
      label: 'Events',
      icon: List,
      color: 'text-pink-300',
      border: 'border-pink-400/80 hover:border-pink-300 bg-pink-950/80 hover:bg-pink-900/85 text-white hover:shadow-[0_0_12px_rgba(244,114,182,0.45)]',
      action: onOpenDirectory
    },
    {
      label: 'Schedule',
      icon: Radio,
      color: 'text-rose-300',
      border: 'border-rose-400/85 hover:border-rose-300 bg-rose-950/85 hover:bg-rose-900/85 text-white hover:shadow-[0_0_12px_rgba(251,113,133,0.45)]',
      action: onOpenLive
    },
    {
      label: 'Arcade',
      icon: Gamepad2,
      color: 'text-fuchsia-300',
      border: 'border-fuchsia-400/85 hover:border-fuchsia-300 bg-purple-950/85 hover:bg-fuchsia-950/90 text-white hover:shadow-[0_0_12px_rgba(232,121,249,0.5)]',
      action: onOpenArcade
    },
    {
      label: 'Gallery',
      icon: ImageIcon,
      color: 'text-indigo-200',
      border: 'border-indigo-400/80 hover:border-indigo-300 bg-indigo-950/80 hover:bg-indigo-900/85 text-white hover:shadow-[0_0_12px_rgba(129,140,248,0.45)]',
      action: onOpenGallery
    },
    {
      id: 'team',
      label: 'Team',
      icon: Users,
      color: 'text-amber-300',
      border: 'border-amber-400/80 hover:border-amber-300 bg-amber-950/80 hover:bg-amber-900/85 text-white hover:shadow-[0_0_12px_rgba(251,191,36,0.45)]',
      action: onOpenTeam
    },
    {
      id: 'developers',
      label: 'Developers',
      icon: Code2,
      color: 'text-yellow-300',
      border: 'border-2 border-yellow-400 hover:border-yellow-200 bg-purple-900/90 hover:bg-purple-800/95 text-white shadow-[0_0_12px_rgba(250,204,21,0.5)] hover:shadow-[0_0_18px_rgba(253,224,71,0.75)]',
      action: onOpenDevelopers
    },
    {
      label: 'Sponsors',
      icon: HeartHandshake,
      color: 'text-emerald-300',
      border: 'border-emerald-400/85 hover:border-emerald-300 bg-emerald-950/85 hover:bg-emerald-900/85 text-white hover:shadow-[0_0_12px_rgba(52,211,153,0.45)]',
      action: onOpenSponsors
    },
    {
      id: 'contact',
      label: 'Contact',
      icon: Phone,
      color: 'text-teal-300',
      border: 'border-teal-400/80 hover:border-teal-300 bg-teal-950/80 hover:bg-teal-900/85 text-white hover:shadow-[0_0_12px_rgba(45,212,191,0.45)]',
      action: onOpenContacts
    },
    {
      label: 'About and FAQs',
      icon: HelpCircle,
      color: 'text-cyan-300',
      border: 'border-cyan-400/80 hover:border-cyan-300 bg-cyan-950/80 hover:bg-cyan-900/85 text-white hover:shadow-[0_0_12px_rgba(34,211,238,0.45)]',
      action: onOpenAboutFaq
    }
  ];

  return (
    <>
    <header className="relative z-40 w-full min-h-14 sm:min-h-16 bg-[#0c061e]/98 border-b-2 border-purple-500/50 px-3 sm:px-5 py-2 flex items-center justify-between gap-2 shrink-0 shadow-2xl shadow-purple-950/60 select-none">
      {/* LEFT: Brand + Dates/Venue */}
      <button
        type="button"
        onClick={() => handleNavClick(onGoHome)}
        className="flex items-center gap-2.5 shrink-0 text-left cursor-pointer"
        aria-label="REVERIE 2K27 Home"
      >
        <img
          src="/assets/branding/reverie_logo.png"
          alt="REVERIE"
          className="h-6 sm:h-7 w-auto object-contain filter drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]"
        />
        <span className="font-display text-xs sm:text-sm text-yellow-400 font-black tracking-wider">
          2K27
        </span>
        <span className="hidden md:inline-block h-5 w-px bg-purple-800/60" />
        <span className="hidden md:flex flex-col leading-tight">
          <span className="font-display text-[11px] text-purple-100 uppercase tracking-wider font-extrabold">
            Feb 18–21, 2027
          </span>
          <span className="font-body text-xs text-slate-300 font-semibold">
            IIIT Kota
          </span>
        </span>
      </button>

      {/* DESKTOP NAV — single-row compact bar on xl+ (1280px+) so header stays 64px */}
      <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1 flex-nowrap justify-center">
        {NAV_ITEMS.map((item) => {
          const IconComp = item.icon;
          const isActive = Boolean(item.id && activeRoute === item.id);
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.action)}
              aria-current={isActive ? 'page' : undefined}
              className={`group px-2.5 py-1.5 min-h-9 rounded-xl border ${item.border} font-display text-[11px] font-extrabold tracking-wide whitespace-nowrap flex items-center gap-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] active:translate-y-0 cursor-pointer ${
                isActive ? 'ring-2 ring-purple-300/90 shadow-[0_0_16px_rgba(168,85,247,0.75)] brightness-125 text-white' : 'shadow-sm'
              }`}
            >
              <IconComp size={14} strokeWidth={2.3} className={`${item.color} shrink-0 transition-transform duration-200 group-hover:scale-110`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* RIGHT: Audio, Fullscreen, Mobile Menu */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={toggleSound}
          title={muted ? 'Unmute Audio' : 'Mute Audio'}
          aria-label={muted ? 'Unmute Audio' : 'Mute Audio'}
          aria-pressed={!muted}
          className="min-w-11 min-h-11 flex items-center justify-center bg-[#140b2e] hover:bg-purple-900 border border-purple-500/60 rounded-xl text-white shadow transition cursor-pointer"
        >
          {muted ? <VolumeX size={18} className="text-rose-400" /> : <Volume2 size={18} className="text-emerald-400" />}
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          title="Toggle Fullscreen"
          aria-label="Toggle Fullscreen"
          className="hidden sm:flex min-w-11 min-h-11 items-center justify-center bg-[#140b2e] hover:bg-purple-900 border border-purple-500/60 rounded-xl text-white shadow transition cursor-pointer"
        >
          {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
        </button>

        <button
          ref={hamburgerRef}
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="xl:hidden min-w-11 min-h-11 flex items-center justify-center bg-purple-950 hover:bg-purple-900 border border-purple-400/80 rounded-xl text-purple-100 hover:text-white shadow cursor-pointer"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>

      {/* MOBILE / TABLET OVERLAY DRAWER — rendered outside <header> so backdrop-blur-md doesn't trap position:fixed */}
      {mobileMenuOpen && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#090418]/98 backdrop-blur-xl p-5 flex flex-col gap-4 overflow-y-auto overscroll-contain xl:hidden select-none"
        >
          <div className="flex items-center justify-between border-b border-purple-800/60 pb-3 shrink-0">
            <div>
              <div className="font-display text-sm text-yellow-400 font-black uppercase tracking-wider">
                REVERIE 2K27 Navigation
              </div>
              <div className="font-body text-xs text-slate-300">
                Feb 18–21, 2027 • IIIT Kota
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                hamburgerRef.current?.focus();
              }}
              className="min-w-11 min-h-11 flex items-center justify-center rounded-xl bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {NAV_ITEMS.map((item) => {
              const IconComp = item.icon;
              const isActive = Boolean(item.id && activeRoute === item.id);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.action)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group px-4 py-3 min-h-12 rounded-xl border ${item.border} font-display text-sm font-extrabold flex items-center gap-3 transition-all duration-200 hover:-translate-y-0.5 text-left cursor-pointer ${
                    isActive ? 'ring-2 ring-purple-300/90 shadow-[0_0_16px_rgba(168,85,247,0.75)] brightness-125 text-white' : ''
                  }`}
                >
                  <IconComp size={19} strokeWidth={2.3} className={`${item.color} transition-transform duration-200 group-hover:scale-110`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
