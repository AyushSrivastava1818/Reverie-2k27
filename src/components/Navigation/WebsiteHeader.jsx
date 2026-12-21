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
      document.documentElement.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handleNavClick = (callback) => {
    if (!callback) return;
    soundEngine.playBlip();
    setMobileMenuOpen(false);
    callback();
  };

  // Unified desktop + mobile navigation with plain + theme labels
  const NAV_ITEMS = [
    { label: 'Events', icon: List, color: 'text-pink-400', border: 'border-pink-500/60 hover:border-pink-400 bg-pink-950/60 text-pink-100', action: onOpenDirectory },
    { label: 'Schedule', icon: Radio, color: 'text-rose-400', border: 'border-rose-500/70 hover:border-rose-400 bg-rose-950/70 text-rose-100', action: onOpenLive },
    { label: 'Gallery (Glimpses)', icon: ImageIcon, color: 'text-indigo-300', border: 'border-indigo-500/60 hover:border-indigo-400 bg-indigo-950/60 text-indigo-100', action: onOpenGallery },
    { label: 'Sponsors', icon: HeartHandshake, color: 'text-emerald-400', border: 'border-emerald-500/70 hover:border-emerald-400 bg-emerald-950/70 text-emerald-100', action: onOpenSponsors },
    { label: 'About & FAQ', icon: HelpCircle, color: 'text-cyan-400', border: 'border-cyan-500/60 hover:border-cyan-400 bg-cyan-950/60 text-cyan-100', action: onOpenAboutFaq },
    { id: 'team', label: 'Team', icon: Users, color: 'text-amber-300', border: 'border-amber-500/60 hover:border-amber-400 bg-amber-950/60 text-amber-100', action: onOpenTeam },
    { id: 'developers', label: 'Developers', icon: Code2, color: 'text-purple-300', border: 'border-purple-400/80 hover:border-purple-300 bg-purple-950/70 text-purple-100', action: onOpenDevelopers },
    { id: 'contact', label: 'Contact', icon: Phone, color: 'text-teal-300', border: 'border-teal-500/60 hover:border-teal-400 bg-teal-950/60 text-teal-100', action: onOpenContacts },
    { label: 'Pixelverse Map', icon: Compass, color: 'text-yellow-300', border: 'border-yellow-500/60 hover:border-yellow-400 bg-yellow-950/60 text-yellow-100', action: onOpenMap },
    { label: 'Arcade', icon: Gamepad2, color: 'text-fuchsia-300', border: 'border-fuchsia-500/70 hover:border-fuchsia-300 bg-purple-950/80 text-fuchsia-100', action: onOpenArcade }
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
              className={`px-2 py-1.5 min-h-9 rounded-xl border ${item.border} hover:text-white font-display text-[11px] font-bold tracking-wide whitespace-nowrap flex items-center gap-1 transition cursor-pointer shadow-sm ${
                isActive ? 'ring-2 ring-purple-300/90 shadow-[0_0_16px_rgba(168,85,247,0.75)] brightness-125 text-white' : ''
              }`}
            >
              <IconComp size={13} className={`${item.color} shrink-0`} />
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
                  className={`px-4 py-3 min-h-12 rounded-xl border ${item.border} font-display text-sm font-bold flex items-center gap-3 transition text-left cursor-pointer ${
                    isActive ? 'ring-2 ring-purple-300/90 shadow-[0_0_16px_rgba(168,85,247,0.75)] brightness-125 text-white' : ''
                  }`}
                >
                  <IconComp size={18} className={item.color} />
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
