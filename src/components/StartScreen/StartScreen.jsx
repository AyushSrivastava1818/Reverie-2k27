import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Compass, Castle, Cpu, Music, Landmark, Gamepad2 } from 'lucide-react';
import { soundEngine } from '../../game/systems/SoundEngine';
import { fireConfetti } from '../../utils/confetti';

/**
 * StartScreen — The Grand Pixelverse Entrance (High-Definition Flagship Edition)
 * - Stage is mathematically aspect-locked (1952:1120 ratio) via ResizeObserver
 * - Zero letterbox distortion, ZERO logo cropping on ANY desktop/laptop resolution
 * - Buttons NEVER overlap Mario or Kota Bot
 * - Buttons are 100% symmetrically centered under the logo and portal
 * - 3D arcade buttons with tactile mechanical push-button depression and sound
 * - Five enlarged Kingdom cards with custom icons and hover elevation
 * - Flawless mobile responsive vertical layout
 */
export function StartScreen({ 
  onStart, 
  onSelectKingdom,
  onOpenDirectory,
  onOpenMap,
  onOpenSkins,
  onOpenBot,
  onOpenStats,
  onOpenLive,
  onOpenArcade,
  isModalOpen = false
}) {
  const containerRef = useRef(null);

  // Mathematical aspect-locked stage sizing (native 1952x1120 artwork ratio = 1.742857)
  // Plus explicit side-wing width so edge-to-edge mountain/star extensions never collapse
  const [stageSize, setStageSize] = useState(() => {
    if (typeof window !== 'undefined') {
      const pw = window.innerWidth;
      const ph = Math.max(window.innerHeight - 64, 400);
      const targetRatio = 1952 / 1120;
      let w = pw;
      let h = pw / targetRatio;
      if (h > ph) {
        h = ph;
        w = ph * targetRatio;
      }
      const nextW = Math.floor(w);
      const nextH = Math.floor(h);
      const wingWidth = pw > nextW ? Math.ceil((pw - nextW) / 2) + 2 : 0;
      return { width: nextW, height: nextH, wingWidth };
    }
    return { width: 976, height: 560, wingWidth: 0 };
  });

  useEffect(() => {
    const updateStageSize = () => {
      if (!containerRef.current) return;
      const pw = containerRef.current.clientWidth;
      const ph = containerRef.current.clientHeight;
      if (!pw || !ph) return;

      const targetRatio = 1952 / 1120;
      let w = pw;
      let h = pw / targetRatio;
      if (h > ph) {
        h = ph;
        w = ph * targetRatio;
      }
      const nextW = Math.floor(w);
      const nextH = Math.floor(h);
      const nextWingW = pw > nextW ? Math.ceil((pw - nextW) / 2) + 2 : 0;
      setStageSize((prev) =>
        prev.width === nextW && prev.height === nextH && prev.wingWidth === nextWingW
          ? prev
          : { width: nextW, height: nextH, wingWidth: nextWingW }
      );
    };

    updateStageSize();

    let ro;
    if (window.ResizeObserver && containerRef.current) {
      ro = new ResizeObserver(updateStageSize);
      ro.observe(containerRef.current);
    }
    window.addEventListener('resize', updateStageSize);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateStageSize);
    };
  }, []);

  const handlePressStart = useCallback(() => {
    soundEngine.playFanfare();

    fireConfetti({
      particleCount: 90,
      spread: 95,
      origin: { y: 0.65 },
      colors: ['#ffffff', '#ec4899', '#8b5cf6', '#fbbf24', '#06b6d4']
    });

    onStart();
  }, [onStart]);

  useEffect(() => {
    if (isModalOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' && document.activeElement === document.body) {
        e.preventDefault();
        handlePressStart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePressStart, isModalOpen]);

  const handleKingdomClick = (sceneKey) => {
    soundEngine.playPipe();
    fireConfetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.85 },
      colors: ['#fbbf24', '#06b6d4', '#ec4899', '#10b981']
    });

    if (sceneKey === 'arcade' || sceneKey === 'FlagshipScene') {
      if (onOpenArcade) {
        onOpenArcade();
        return;
      }
    }

    if (onSelectKingdom) {
      onSelectKingdom(sceneKey);
    } else {
      onStart();
    }
  };

  const kingdoms = [
    { 
      id: 'StartingKingdomScene', 
      name: 'STARTING', 
      tag: 'GATEWAY',
      Icon: Castle,
      left: '17.2%',
      width: '12.2%',
      borderClass: 'border-yellow-400 text-yellow-300 bg-[#1e1302]/95 hover:bg-[#2e1c03]',
      style: {
        boxShadow: '0 5px 0 #713f12, 0 0 18px rgba(234, 179, 8, 0.45)'
      },
      hoverStyle: 'hover:shadow-[0_8px_0_#713f12,0_0_28px_rgba(234,179,8,0.9)]'
    },
    { 
      id: 'TechKingdomScene', 
      name: 'TECH', 
      tag: 'CYBER',
      Icon: Cpu,
      left: '30.6%',
      width: '12.2%',
      borderClass: 'border-cyan-400 text-cyan-300 bg-[#021824]/95 hover:bg-[#03263a]',
      style: {
        boxShadow: '0 5px 0 #0e7490, 0 0 18px rgba(6, 182, 212, 0.45)'
      },
      hoverStyle: 'hover:shadow-[0_8px_0_#0e7490,0_0_28px_rgba(6,182,212,0.9)]'
    },
    { 
      id: 'CultureKingdomScene', 
      name: 'CULTURE', 
      tag: 'CONCERT',
      Icon: Music,
      left: '43.9%',
      width: '12.2%',
      borderClass: 'border-pink-400 text-pink-300 bg-[#210214]/95 hover:bg-[#340420]',
      style: {
        boxShadow: '0 5px 0 #9d174d, 0 0 18px rgba(236, 72, 153, 0.45)'
      },
      hoverStyle: 'hover:shadow-[0_8px_0_#9d174d,0_0_28px_rgba(236,72,153,0.9)]'
    },
    { 
      id: 'arcade', 
      name: 'ARCADE', 
      tag: 'QUEST',
      Icon: Gamepad2,
      left: '57.2%',
      width: '12.2%',
      borderClass: 'border-amber-400 text-yellow-300 bg-[#221002]/95 hover:bg-[#361903]',
      style: {
        boxShadow: '0 5px 0 #92400e, 0 0 18px rgba(245, 158, 11, 0.45)'
      },
      hoverStyle: 'hover:shadow-[0_8px_0_#92400e,0_0_28px_rgba(245,158,11,0.9)]'
    },
    { 
      id: 'FestivalPlazaScene', 
      name: 'PLAZA', 
      tag: 'PAVILION',
      Icon: Landmark,
      left: '70.6%',
      width: '12.2%',
      borderClass: 'border-emerald-400 text-emerald-300 bg-[#021c14]/95 hover:bg-[#032b1f]',
      style: {
        boxShadow: '0 5px 0 #065f46, 0 0 18px rgba(16, 185, 129, 0.45)'
      },
      hoverStyle: 'hover:shadow-[0_8px_0_#065f46,0_0_28px_rgba(16,185,129,0.9)]'
    }
  ];

  return (
    <div ref={containerRef} className="relative z-20 w-full flex-1 min-h-[calc(100dvh-4rem)] sm:h-[calc(100dvh-4rem)] sm:min-h-0 flex items-center justify-center bg-[#070216] overflow-x-clip select-none animate-fadeIn">
      
      {/* --------------------------------------------------------------------- */}
      {/* 1. Seamless Full-Bleed Cosmic Sky & Deep Horizon Backdrop (fallback) */}
      {/* --------------------------------------------------------------------- */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #13032a 0%, #18063a 30%, #21074a 52%, #15032f 70%, #09001d 90%, #060017 100%)'
        }}
      >
        <div
          className="absolute inset-0 opacity-35 sm:hidden"
          style={{ backgroundImage: `url('/assets/backgrounds/bg_stars.png')`, backgroundRepeat: 'repeat' }}
        />
        <div className="crt-overlay absolute inset-0 opacity-12 pointer-events-none" />
      </div>

      {/* --------------------------------------------------------------------- */}
      {/* 2. DESKTOP / TABLET: Full-Bleed Seamless Master Stage + Side Wings */}
      {/*    Explicit-width wings seamlessly continue the exact pixel-art */}
      {/*    mountains, starry sky, pink foliage, and dark horizon band to */}
      {/*    both edges of any screen while keeping buttons 100% aligned. */}
      {/* --------------------------------------------------------------------- */}
      <div className="hidden sm:flex items-center justify-center w-full h-full overflow-hidden relative z-10">
        {/* Left Seamless Mountain & Starfield Extension */}
        {stageSize.wingWidth > 0 && (
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-1/2 -translate-y-1/2 pointer-events-none overflow-hidden z-0"
            style={{
              right: `calc(50% + ${stageSize.width / 2 - 2}px)`,
              width: `${stageSize.wingWidth}px`,
              height: `${stageSize.height}px`
            }}
          >
            <img
              src="/assets/hero_wing_left.jpg"
              alt=""
              decoding="async"
              className="absolute right-0 top-0 h-full w-auto max-w-none min-w-full object-cover object-right select-none"
            />
          </div>
        )}

        <div 
          className="relative overflow-hidden shrink-0 z-10"
          style={{
            width: `${stageSize.width}px`,
            height: `${stageSize.height}px`,
            maxWidth: '100%',
            maxHeight: '100%'
          }}
        >
          {/* Clean Master Artwork Backdrop (baked cubes & shooting stars extracted below; moon untouched!) */}
          <img
            src="/assets/hero_live/backdrop_clean.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-fill pointer-events-none"
          />

        {/* LIVE ORIGINAL ELEMENTS ONLY (zero extra elements; moon & moon clouds untouched!) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-10" aria-hidden="true">
          <img
            src="/assets/hero_live/cube_pink.png"
            alt=""
            decoding="async"
            className="hero-cube hero-cube-1 absolute select-none"
            style={{ left: '12.109%', top: '8.167%', width: '5.495%', height: '8.212%' }}
          />
          <img
            src="/assets/hero_live/cube_cyan.png"
            alt=""
            decoding="async"
            className="hero-cube hero-cube-2 absolute select-none"
            style={{ left: '4.297%', top: '23.503%', width: '4.844%', height: '6.261%' }}
          />
          <img
            src="/assets/hero_live/cube_purple.png"
            alt=""
            decoding="async"
            className="hero-cube hero-cube-3 absolute select-none"
            style={{ left: '77.214%', top: '26.316%', width: '4.453%', height: '7.078%' }}
          />
          <img
            src="/assets/hero_live/star_left.png"
            alt=""
            decoding="async"
            className="hero-orig-star hero-orig-star-left absolute select-none"
            style={{ left: '16.536%', top: '22.459%', width: '8.49%', height: '11.162%' }}
          />
          <img
            src="/assets/hero_live/star_right.png"
            alt=""
            decoding="async"
            className="hero-orig-star hero-orig-star-right absolute select-none"
            style={{ left: '76.042%', top: '4.083%', width: '7.318%', height: '12.296%' }}
          />
          <img
            src="/assets/hero_live/moon_cloud_right.png"
            alt=""
            decoding="async"
            className="hero-moon-cloud hero-moon-cloud-right absolute select-none"
            style={{ left: '87.891%', top: '16.878%', width: '11.484%', height: '6.987%' }}
          />
        </div>

        {/* HERO DATES & VENUE PILL (Desktop) */}
        <div className="absolute top-[5.2%] inset-x-0 z-40 flex justify-center pointer-events-none">
          <div
            className="min-w-[36%] text-center px-5 py-1 rounded-full bg-[#0d0520] border border-yellow-400/80 text-yellow-300 font-display font-black tracking-wider uppercase shadow-lg"
            style={{ fontSize: 'clamp(8px, 0.95vw, 12px)' }}
          >
            Feb 18–21, 2027 • IIIT Kota, Rajasthan
          </div>
        </div>

        {/* 3D FLOATING HOTSPOT FOR MASCOT & KOTA BOT */}
        <div 
          onClick={handlePressStart}
          onMouseEnter={() => soundEngine.playBlip()}
          title="Play Pixelverse World!"
          className="absolute cursor-pointer transition-transform hover:scale-105 active:scale-95 group z-30"
          style={{ left: '43.0%', top: '50.0%', width: '14.0%', height: '16.0%' }}
        >
          {/* Subtle glowing ground ring indicator, zero face obstruction */}
          <div className="w-full h-full rounded-2xl opacity-0 group-hover:opacity-100 border border-pink-400/30 transition-all flex items-end justify-center pb-0 relative">
            <span className="absolute -bottom-5 font-display text-[8px] font-black tracking-widest text-pink-300 uppercase bg-black/90 px-2 py-0.5 rounded-full border border-pink-400/60 shadow-lg pointer-events-none">
              ENTER WORLD
            </span>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* PRIMARY 3D ACTION BAR (Generous breathing room BELOW Mario & Kota)     */}
        {/* Zero obstruction of characters — Clean, Flagship, 3D Push Buttons!    */}
        {/* ===================================================================== */}
        
        {/* BUTTON 1: PRIMARY CTA — EXPLORE EVENTS (Left) */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playBlip();
            onOpenDirectory();
          }}
          onMouseEnter={() => soundEngine.playBlip()}
          className="absolute z-40 rounded-full font-display font-black tracking-widest uppercase text-white flex items-center justify-center gap-2 transition-all cursor-pointer bg-linear-to-r from-pink-500 via-rose-500 to-pink-600 border-2 border-pink-200 shadow-[0_5px_0_#831843,0_10px_20px_rgba(244,63,94,0.6)] hover:shadow-[0_8px_0_#831843,0_14px_28px_rgba(244,63,94,0.9)] hover:-translate-y-1 hover:scale-[1.02] active:translate-y-1.5 active:shadow-[0_2px_0_#831843,0_4px_10px_rgba(244,63,94,0.5)] active:scale-[0.98]"
          style={{
            left: '17.2%',
            top: '69.0%',
            width: '22.0%',
            height: '7.8%',
            fontSize: 'clamp(10px, 1.0vw, 14px)',
            cursor: 'pointer'
          }}
        >
          <Compass size={16} className="shrink-0 drop-shadow" />
          <span className="drop-shadow">EXPLORE EVENTS</span>
        </button>

        {/* BUTTON 2: FEATURED PRIMARY CTA — PLAY PIXELVERSE (Center Spotlight) */}
        <button
          type="button"
          onClick={handlePressStart}
          onMouseEnter={() => soundEngine.playBlip()}
          className="play-cta-highlight absolute z-40 rounded-full font-display font-black tracking-widest uppercase text-[#1a0633] flex items-center justify-center gap-2 transition-all cursor-pointer overflow-hidden bg-linear-to-r from-yellow-300 via-amber-400 to-yellow-300 hover:from-yellow-200 hover:via-amber-300 hover:to-yellow-200 border-2 border-white hover:-translate-y-1.5 hover:scale-[1.045] active:translate-y-1.5 active:scale-[0.98]"
          style={{
            left: '40.8%',
            top: '69.0%',
            width: '23.0%',
            height: '7.8%',
            fontSize: 'clamp(9.5px, 0.96vw, 13.5px)',
            cursor: 'pointer'
          }}
        >
          <span className="play-cta-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
          <Play size={16} fill="currentColor" className="relative z-10 text-[#1a0633] shrink-0" />
          <span className="relative z-10">PLAY PIXELVERSE</span>
        </button>

        {/* BUTTON 3: ARCADE MIXTAPE (Right) */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playFanfare();
            onOpenArcade?.();
          }}
          onMouseEnter={() => soundEngine.playBlip()}
          className="absolute z-40 rounded-full font-display font-black tracking-widest uppercase text-cyan-200 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer bg-[#130a30]/98 hover:bg-[#1f104d] border-2 border-cyan-400 hover:border-cyan-300 shadow-[0_5px_0_#0e7490,0_10px_20px_rgba(6,182,212,0.5)] hover:shadow-[0_8px_0_#0e7490,0_14px_28px_rgba(6,182,212,0.85)] hover:-translate-y-1 hover:scale-[1.02] active:translate-y-1.5 active:shadow-[0_2px_0_#0e7490,0_4px_10px_rgba(6,182,212,0.4)] active:scale-[0.98]"
          style={{
            left: '65.4%',
            top: '69.0%',
            width: '22.4%',
            height: '7.8%',
            fontSize: 'clamp(10px, 1.0vw, 14px)',
            cursor: 'pointer'
          }}
        >
          <Gamepad2 size={16} className="text-cyan-400 shrink-0" />
          <span className="drop-shadow">ARCADE STAGES</span>
        </button>

        {/* FIVE ENLARGED 3D KINGDOM BUTTONS (Symmetrically Positioned Over Neon Rail) */}
        {kingdoms.map((k) => {
          const IconComponent = k.Icon;
          return (
            <button
              key={k.id}
              onClick={() => handleKingdomClick(k.id)}
              onMouseEnter={() => soundEngine.playBlip()}
              title={`Explore ${k.name} Kingdom`}
              className={`absolute z-40 rounded-xl border-2 ${k.borderClass} ${k.hoverStyle} flex items-center justify-center gap-1.5 px-1.5 transition-all cursor-pointer backdrop-blur-md hover:-translate-y-1 hover:scale-[1.03] active:translate-y-1 active:scale-[0.97]`}
              style={{
                left: k.left,
                top: '80.6%',
                width: k.width,
                height: '8.4%',
                ...k.style,
                cursor: 'pointer'
              }}
            >
              <IconComponent size={16} className="shrink-0 filter drop-shadow" />
              <div className="flex flex-col items-start text-left leading-none">
                <span className="font-display font-black tracking-wider uppercase text-[11px] lg:text-xs">
                  {k.name}
                </span>
                <span className="font-body text-[8px] lg:text-[9px] tracking-widest text-slate-400 font-bold uppercase mt-0.5 opacity-80">
                  {k.tag}
                </span>
              </div>
            </button>
          );
        })}

        {/* FOOTER BADGE */}
        <div 
          className="absolute inset-x-0 bottom-[2.5%] text-center text-xs tracking-widest uppercase font-display text-purple-200/90 font-bold"
        >
          Feb 18–21, 2027 • 5 Stages • 18 Events • IIIT Kota
        </div>

        </div>

        {/* Right Seamless Mountain & Starfield Extension */}
        {stageSize.wingWidth > 0 && (
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-1/2 -translate-y-1/2 pointer-events-none overflow-hidden z-0"
            style={{
              left: `calc(50% + ${stageSize.width / 2 - 2}px)`,
              width: `${stageSize.wingWidth}px`,
              height: `${stageSize.height}px`
            }}
          >
            <img
              src="/assets/hero_wing_right.jpg"
              alt=""
              decoding="async"
              className="absolute left-0 top-0 h-full w-auto max-w-none min-w-full object-cover object-left select-none"
            />
          </div>
        )}
      </div>

      {/* --------------------------------------------------------------------- */}
      {/* 3. MOBILE PRESENTATION (Touch-Optimized Flagship Stack for < 640px) */}
      {/* --------------------------------------------------------------------- */}
      <div className="sm:hidden relative z-30 w-full min-h-[calc(100dvh-4rem)] flex flex-col items-center justify-between py-2 px-3 bg-linear-to-b from-[#080214]/95 via-[#15072e]/90 to-[#080214]/98">
        
        {/* Mobile Hero Header - 100% Symmetrically Centered */}
        <div className="flex flex-col items-center text-center pt-1 shrink-0 w-full max-w-xs mx-auto self-center">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/90 border border-purple-500/60 text-purple-100 text-xs font-display font-bold tracking-wider mb-1.5 shadow-md shadow-purple-950/80 mx-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>FEB 18–21, 2027 • IIIT KOTA</span>
          </div>

          <img 
            src="/assets/branding/reverie_logo.png" 
            alt="REVERIE 2K27" 
            decoding="async"
            className="w-52 max-w-[80vw] h-auto object-contain mx-auto filter drop-shadow-[0_0_20px_rgba(168,85,247,0.8)]"
          />

          <div className="flex items-center justify-center gap-2 mt-1 mx-auto">
            <span className="h-0.5 w-8 bg-yellow-400 shadow-[0_0_8px_#fbbf24]" />
            <span className="font-display text-sm text-yellow-400 font-black tracking-widest drop-shadow-[0_0_10px_rgba(250,204,21,0.6)]">
              2K27
            </span>
            <span className="h-0.5 w-8 bg-yellow-400 shadow-[0_0_8px_#fbbf24]" />
          </div>

          <h1 className="font-display text-xs text-white font-black tracking-widest uppercase mt-0.5 drop-shadow text-center w-full">
            THE PIXELVERSE
          </h1>
          <p className="font-body text-[9px] text-purple-200 font-semibold uppercase tracking-wider mt-0.5 opacity-90 text-center w-full">
            ENTER THE WORLD • EXPLORE THE FEST
          </p>

          {/* Glowing Micro-Stat Chips (Centered) */}
          <div className="flex items-center justify-center gap-1.5 flex-wrap my-2 shrink-0 mx-auto">
            <span className="px-2.5 py-1 rounded-full bg-yellow-950/80 border border-yellow-500/60 text-yellow-200 text-xs font-display font-bold tracking-wider flex items-center gap-1 shadow">
              4 DAYS • FEB 18–21
            </span>
            <span className="px-2.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/60 text-cyan-200 text-xs font-display font-bold tracking-wider flex items-center gap-1 shadow">
              18 EVENTS
            </span>
            <span className="px-2.5 py-1 rounded-full bg-purple-950/80 border border-purple-500/60 text-purple-200 text-xs font-display font-bold tracking-wider flex items-center gap-1 shadow">
              IIIT KOTA
            </span>
          </div>
        </div>

        {/* Mobile Grand Portal Stage (Pixel Art Archway with Mario & Kota Bot) */}
        <div className="flex flex-col items-center my-1.5 shrink-0 w-full max-w-xs mx-auto self-center">
          {/* Floating animated gold coins above portal */}
          <div className="flex items-center justify-center gap-3 mb-1 mx-auto">
            <span className="text-yellow-400 text-xs animate-bounce" style={{ animationDelay: '0ms' }}>🪙</span>
            <span className="text-yellow-400 text-xs animate-bounce" style={{ animationDelay: '150ms' }}>🪙</span>
            <span className="text-yellow-400 text-xs animate-bounce" style={{ animationDelay: '300ms' }}>🪙</span>
            <span className="text-yellow-400 text-xs animate-bounce" style={{ animationDelay: '450ms' }}>🪙</span>
          </div>

          <div 
            onClick={handlePressStart}
            onMouseEnter={() => soundEngine.playBlip()}
            className="relative cursor-pointer transition-transform active:scale-95 group rounded-2xl overflow-hidden border-2 border-purple-400/80 shadow-[0_0_30px_rgba(168,85,247,0.6)] bg-[#0e0722] mx-auto"
            title="Tap to Play Pixelverse"
          >
            <img 
              src="/assets/portal_stage.png" 
              alt="Pixelverse Entrance Portal" 
              fetchPriority="high"
              decoding="async"
              className="w-64 max-w-[78vw] h-auto object-contain image-rendering-pixelated block mx-auto"
              style={{ imageRendering: 'pixelated' }}
            />
          </div>

          {/* Centered Pulse Beacon Badge Directly Below Portal */}
          <div 
            onClick={handlePressStart}
            className="mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-1 rounded-full bg-pink-950/80 border border-pink-500/70 text-pink-300 font-display text-[10px] font-black tracking-widest uppercase shadow-[0_0_15px_rgba(244,63,94,0.5)] animate-pulse cursor-pointer mx-auto text-center"
          >
            <Play size={10} fill="#f472b6" className="shrink-0" />
            <span>PRESS TO ENTER PIXELVERSE</span>
          </div>
        </div>

        {/* Mobile Primary Action Buttons (100% Centered) */}
        <div className="flex flex-col items-center gap-2.5 w-full max-w-xs mx-auto self-center shrink-0 mb-2">
          {/* PRIMARY: EXPLORE EVENTS */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playBlip();
              onOpenDirectory();
            }}
            onMouseEnter={() => soundEngine.playBlip()}
            className="w-full min-h-11 py-3 px-5 rounded-full font-display text-xs font-black tracking-widest uppercase text-white flex items-center justify-center gap-2 transition-all cursor-pointer bg-linear-to-r from-pink-500 via-rose-500 to-pink-600 border-2 border-pink-200 shadow-[0_4px_0_#831843,0_8px_20px_rgba(244,63,94,0.6)] active:translate-y-1 active:shadow-[0_1px_0_#831843]"
          >
            <Compass size={16} className="shrink-0 drop-shadow" />
            <span className="drop-shadow">EXPLORE EVENTS (18)</span>
          </button>

          {/* FEATURED: PLAY PIXELVERSE (Spotlight CTA) */}
          <button
            type="button"
            onClick={handlePressStart}
            onMouseEnter={() => soundEngine.playBlip()}
            className="play-cta-highlight relative overflow-hidden w-full min-h-11 py-3 px-5 rounded-full font-display text-xs font-black tracking-widest uppercase text-[#1a0633] flex items-center justify-center gap-2 transition-all cursor-pointer bg-linear-to-r from-yellow-300 via-amber-400 to-yellow-300 border-2 border-white active:translate-y-1"
          >
            <span className="play-cta-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
            <Play size={16} fill="currentColor" className="relative z-10 text-[#1a0633] shrink-0" />
            <span className="relative z-10">PLAY PIXELVERSE</span>
          </button>

          {/* ARCADE STAGES */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playFanfare();
              onOpenArcade?.();
            }}
            onMouseEnter={() => soundEngine.playBlip()}
            className="w-full min-h-11 py-2.5 px-5 rounded-full font-display text-xs font-black tracking-widest uppercase text-yellow-200 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer bg-linear-to-r from-purple-950 via-indigo-950 to-purple-950 border-2 border-yellow-400 shadow-[0_4px_0_#78350f,0_0_15px_rgba(250,204,21,0.4)] active:translate-y-1 active:shadow-none"
          >
            <Gamepad2 size={16} className="text-yellow-400 shrink-0" />
            <span className="drop-shadow">ARCADE STAGES</span>
          </button>
        </div>

        {/* Mobile Fast Navigation Quick-Pill Row */}
        <div className="flex items-center justify-center gap-1.5 w-full max-w-xs mx-auto self-center mb-2 shrink-0">
          <button
            onClick={() => { soundEngine.playBlip(); onOpenMap?.(); }}
            className="flex-1 py-1 px-1 rounded-lg bg-amber-950/80 border border-amber-500/60 text-amber-200 font-display text-[9px] font-black uppercase flex items-center justify-center gap-1 shadow transition-transform active:scale-95 cursor-pointer"
          >
            <span>🗺️</span>
            <span>MAP</span>
          </button>
          <button
            onClick={() => { soundEngine.playBlip(); onOpenSkins?.(); }}
            className="flex-1 py-1 px-1 rounded-lg bg-cyan-950/80 border border-cyan-500/60 text-cyan-200 font-display text-[9px] font-black uppercase flex items-center justify-center gap-1 shadow transition-transform active:scale-95 cursor-pointer"
          >
            <span>👔</span>
            <span>SKINS</span>
          </button>
          <button
            onClick={() => { soundEngine.playBlip(); onOpenBot?.(); }}
            className="flex-1 py-1 px-1 rounded-lg bg-purple-950/80 border border-purple-400/60 text-purple-200 font-display text-[9px] font-black uppercase flex items-center justify-center gap-1 shadow transition-transform active:scale-95 cursor-pointer"
          >
            <span>🤖</span>
            <span>BOT</span>
          </button>
          <button
            onClick={() => { soundEngine.playBlip(); onOpenStats?.(); }}
            className="flex-1 py-1 px-1 rounded-lg bg-rose-950/80 border border-rose-500/60 text-rose-200 font-display text-[9px] font-black uppercase flex items-center justify-center gap-1 shadow transition-transform active:scale-95 cursor-pointer"
          >
            <span>📊</span>
            <span>STATS</span>
          </button>
          <button
            onClick={() => { soundEngine.playBlip(); onOpenLive?.(); }}
            className="flex-1 py-1 px-1 rounded-lg bg-emerald-950/80 border border-emerald-500/60 text-emerald-200 font-display text-[9px] font-black uppercase flex items-center justify-center gap-1 shadow transition-transform active:scale-95 cursor-pointer"
          >
            <span>📻</span>
            <span>LIVE</span>
          </button>
        </div>

        {/* Mobile 5 Kingdom Fast-Travel Cards - 100% Symmetrically Centered */}
        <div className="w-full max-w-xs mx-auto self-center shrink-0 mb-1">
          <div className="text-center font-display text-[9px] font-black tracking-widest uppercase text-purple-300 mb-1.5 flex items-center justify-center gap-1.5 opacity-90 mx-auto">
            <span className="h-px w-6 bg-purple-500/50" />
            <span>EXPLORE 5 FESTIVAL STAGES</span>
            <span className="h-px w-6 bg-purple-500/50" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {kingdoms.slice(0, 4).map((k) => {
              const IconComp = k.Icon;
              return (
                <button
                  key={k.id}
                  onClick={() => handleKingdomClick(k.id)}
                  onMouseEnter={() => soundEngine.playBlip()}
                  className={`py-2.5 px-2 rounded-xl border-2 ${k.borderClass} flex flex-col items-center justify-center text-center transition-all active:translate-y-0.5 active:scale-95 shadow-md`}
                  style={{ cursor: 'pointer' }}
                >
                  <IconComp size={18} className="shrink-0 drop-shadow mb-1 mx-auto" />
                  <span className="font-display font-black text-[11px] uppercase tracking-wider text-center w-full block">
                    {k.name}
                  </span>
                  <span className="font-body text-[8.5px] text-slate-300 font-bold uppercase tracking-widest opacity-80 text-center w-full block mt-0.5">
                    {k.tag}
                  </span>
                </button>
              );
            })}

            {/* Festival Plaza spans across 2 columns (100% Centered) */}
            <button
              onClick={() => handleKingdomClick('FestivalPlazaScene')}
              onMouseEnter={() => soundEngine.playBlip()}
              className="col-span-2 py-2.5 px-3 rounded-xl border-2 border-emerald-400 text-emerald-300 bg-[#021c14]/95 flex flex-col items-center justify-center text-center transition-all active:translate-y-0.5 active:scale-95 shadow-md shadow-emerald-950/60"
              style={{ cursor: 'pointer' }}
            >
              <div className="flex items-center justify-center gap-1.5 w-full text-center">
                <Landmark size={16} className="shrink-0 drop-shadow text-emerald-300" />
                <span className="font-display font-black text-[11px] uppercase tracking-wider text-center">
                  FESTIVAL PLAZA
                </span>
              </div>
              <span className="font-body text-[8.5px] text-emerald-200/90 font-bold uppercase tracking-widest text-center mt-0.5">
                HONOR PAVILION & SPONSORS
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Footer Badge - Centered */}
        <div className="text-center font-display text-[8.5px] text-purple-300/80 font-bold uppercase tracking-widest pt-1 shrink-0">
          ✦ 5 LIVING KINGDOMS • 18 EVENTS • IIIT KOTA ✦
        </div>

      </div>

    </div>
  );
}
