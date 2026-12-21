import React, { useState, useCallback, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, RotateCw, X } from 'lucide-react';
import { developersData } from '../../data/developers';
import { DeveloperCard } from './DeveloperCard';
import { Footer } from '../Navigation/Footer';
import { soundEngine } from '../../game/systems/SoundEngine';

const SPARKLE_PIXELS = [
  { top: '14%', left: '14%', size: 5, color: '#22d3ee', delay: '0s' },
  { top: '20%', left: '85%', size: 4, color: '#f472b6', delay: '0.7s' },
  { top: '42%', left: '7%', size: 4, color: '#a855f7', delay: '1.1s' },
  { top: '36%', left: '92%', size: 5, color: '#22d3ee', delay: '0.4s' },
  { top: '65%', left: '12%', size: 4, color: '#fde047', delay: '1.5s' },
  { top: '72%', left: '87%', size: 5, color: '#f472b6', delay: '0.9s' }
];

function PixelHeart() {
  return (
    <svg
      viewBox="0 0 13 12"
      className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-[0_0_10px_rgba(244,63,94,0.85)]"
      style={{ shapeRendering: 'crispEdges' }}
      aria-hidden="true"
    >
      <rect x="2" y="0" width="3" height="1" fill="#ffffff" />
      <rect x="8" y="0" width="3" height="1" fill="#ffffff" />
      <rect x="1" y="1" width="1" height="1" fill="#ffffff" />
      <rect x="5" y="1" width="1" height="1" fill="#ffffff" />
      <rect x="7" y="1" width="1" height="1" fill="#ffffff" />
      <rect x="11" y="1" width="1" height="1" fill="#ffffff" />
      <rect x="0" y="2" width="1" height="4" fill="#ffffff" />
      <rect x="6" y="2" width="1" height="1" fill="#ffffff" />
      <rect x="12" y="2" width="1" height="4" fill="#ffffff" />
      <rect x="1" y="6" width="1" height="1" fill="#ffffff" />
      <rect x="11" y="6" width="1" height="1" fill="#ffffff" />
      <rect x="2" y="7" width="1" height="1" fill="#ffffff" />
      <rect x="10" y="7" width="1" height="1" fill="#ffffff" />
      <rect x="3" y="8" width="1" height="1" fill="#ffffff" />
      <rect x="9" y="8" width="1" height="1" fill="#ffffff" />
      <rect x="4" y="9" width="1" height="1" fill="#ffffff" />
      <rect x="8" y="9" width="1" height="1" fill="#ffffff" />
      <rect x="5" y="10" width="1" height="1" fill="#ffffff" />
      <rect x="7" y="10" width="1" height="1" fill="#ffffff" />
      <rect x="6" y="11" width="1" height="1" fill="#ffffff" />
      <rect x="2" y="1" width="3" height="1" fill="#fb7185" />
      <rect x="8" y="1" width="3" height="1" fill="#f43f5e" />
      <rect x="1" y="2" width="5" height="4" fill="#f43f5e" />
      <rect x="7" y="2" width="5" height="4" fill="#e11d48" />
      <rect x="6" y="3" width="1" height="3" fill="#e11d48" />
      <rect x="2" y="6" width="9" height="1" fill="#e11d48" />
      <rect x="3" y="7" width="7" height="1" fill="#be123c" />
      <rect x="4" y="8" width="5" height="1" fill="#be123c" />
      <rect x="5" y="9" width="3" height="1" fill="#9f1239" />
      <rect x="6" y="10" width="1" height="1" fill="#9f1239" />
      <rect x="2" y="2" width="1" height="2" fill="#ffe4e6" />
      <rect x="3" y="2" width="1" height="1" fill="#ffe4e6" />
    </svg>
  );
}

function TitleSparkle() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 shrink-0 drop-shadow-[0_0_12px_rgba(253,224,71,0.9)]"
      aria-hidden="true"
    >
      <path
        d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z"
        fill="#fde047"
      />
      <circle cx="12" cy="12" r="2.8" fill="#ffffff" />
      <circle cx="19.5" cy="4.5" r="1.6" fill="#fef08a" />
      <circle cx="4.5" cy="19.5" r="1.2" fill="#f59e0b" />
    </svg>
  );
}

function GoldCoinEmblem() {
  return (
    <svg
      viewBox="0 0 28 28"
      className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 drop-shadow-[0_0_10px_rgba(250,204,21,0.85)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="coinFaceDev" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="45%" stopColor="#facc15" />
          <stop offset="85%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
        <linearGradient id="coinRimDev" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
      <circle cx="14" cy="14" r="12.5" fill="url(#coinRimDev)" />
      <circle cx="14" cy="14" r="9.8" fill="url(#coinFaceDev)" stroke="#78350f" strokeWidth="1" />
      <path
        d="M14 7.5 L15.9 12.1 L20.5 14 L15.9 15.9 L14 20.5 L12.1 15.9 L7.5 14 L12.1 12.1 Z"
        fill="#fef08a"
        stroke="#b45309"
        strokeWidth="0.7"
      />
    </svg>
  );
}

export function DevelopersModal({ coinCount = 0, onClose, onNavigate }) {
  const [flippedIds, setFlippedIds] = useState(() => ({}));
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef(null);
  const scrollRafRef = useRef(null);

  const handleToggleCard = useCallback((id) => {
    soundEngine.playBlip();
    setFlippedIds((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  }, []);

  const scrollToSlide = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(developersData.length - 1, idx));
    setActiveSlide(clamped);
    const el = carouselRef.current;
    if (!el) return;
    const child = el.children[clamped];
    if (child) {
      el.scrollTo({
        left: child.offsetLeft - (el.clientWidth - child.clientWidth) / 2,
        behavior: 'smooth'
      });
    }
  }, []);

  const handleCarouselScroll = useCallback(() => {
    if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
    scrollRafRef.current = requestAnimationFrame(() => {
      const el = carouselRef.current;
      if (!el) return;
      const center = el.scrollLeft + el.clientWidth / 2;
      let closest = 0;
      let minDist = Infinity;
      for (let i = 0; i < el.children.length; i++) {
        const child = el.children[i];
        const childCenter = child.offsetLeft + child.clientWidth / 2;
        const dist = Math.abs(childCenter - center);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      }
      setActiveSlide(closest);
    });
  }, []);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
    };
  }, []);

  const formattedCoins = String(coinCount || 0).padStart(3, '0');

  return (
    <section
      role="region"
      aria-label="Meet the Dev Squad"
      className="relative w-full flex-1 flex flex-col bg-[#060417] text-white overflow-x-clip"
    >
      {/* MAIN ARCADE STAGE (starts flush beneath WebsiteHeader with zero background bleed!) */}
      <div className="relative min-h-[calc(100dvh-4rem)] w-full flex flex-col justify-between overflow-x-clip bg-[#060417]">
        {/* Crisp high-res neon arcade stage background */}
        <img
          src="/assets/developers/dev_squad_bg.jpg"
          alt=""
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-bottom select-none z-0"
        />
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 44%, rgba(16, 8, 42, 0.14) 0%, rgba(5, 3, 18, 0.42) 72%, rgba(4, 2, 14, 0.72) 100%)'
          }}
          aria-hidden="true"
        />

        {/* Ambient floating neon sparkles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
          {SPARKLE_PIXELS.map((sp, i) => (
            <span
              key={i}
              className="dev-pixel-sparkle absolute rounded-[1px]"
              style={{
                top: sp.top,
                left: sp.left,
                width: `${sp.size}px`,
                height: `${sp.size}px`,
                backgroundColor: sp.color,
                boxShadow: `0 0 12px ${sp.color}`,
                animationDelay: sp.delay
              }}
            />
          ))}
        </div>

        {/* Left & Right 3D-shaded Neon Arcade Cabinets */}
        <img
          src="/assets/developers/arcade_left.png"
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute left-1 2xl:left-6 bottom-12 w-32 2xl:w-40 h-auto z-10 drop-shadow-[0_0_24px_rgba(34,211,238,0.45)]"
        />
        <img
          src="/assets/developers/arcade_right.png"
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute right-1 2xl:right-6 bottom-12 w-32 2xl:w-40 h-auto z-10 drop-shadow-[0_0_24px_rgba(236,72,153,0.45)]"
        />

        {/* Bottom-corner 3D Metallic Golden Coin Stacks */}
        <img
          src="/assets/developers/coins_left.png"
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute left-3 sm:left-5 bottom-2 w-24 sm:w-28 h-auto z-10 drop-shadow-[0_6px_18px_rgba(250,204,21,0.45)]"
        />
        <img
          src="/assets/developers/coins_right.png"
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute right-3 sm:right-5 bottom-2 w-24 sm:w-30 h-auto z-10 drop-shadow-[0_6px_18px_rgba(250,204,21,0.45)]"
        />

        {/* CONTENT LAYER */}
        <div className="relative z-20 w-full max-w-[1260px] mx-auto px-3 sm:px-6 lg:px-10 pt-5 sm:pt-7 pb-8 flex flex-col items-center justify-start lg:justify-center gap-5 sm:gap-6 flex-1">
          {/* TOP ROW: 3 Pixel Hearts | Heading | Gold Coin Counter */}
          <div className="w-full flex flex-col gap-3">
            <div className="w-full flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-1.5" aria-label="Three pixel hearts">
                <PixelHeart />
                <PixelHeart />
                <PixelHeart />
              </div>

              <div className="hidden md:flex items-center justify-center gap-3.5">
                <TitleSparkle />
                <h1 className="font-['Press_Start_2P',monospace] text-[clamp(1.2rem,2.6vw,2.3rem)] leading-tight text-[#fef08a] tracking-[0.04em] uppercase [text-shadow:0_4px_0_#92400e,0_7px_0_#2e1065,0_0_28px_rgba(250,204,21,0.6)]">
                  MEET THE DEV SQUAD
                </h1>
                <TitleSparkle />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="dev-badge-chamfer inline-flex p-[2px] bg-linear-to-r from-[#a855f7] via-[#ec4899] to-[#22d3ee] shadow-[0_0_20px_rgba(168,85,247,0.45)]">
                  <div className="dev-badge-chamfer inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 bg-[#0c0722]/95">
                    <GoldCoinEmblem />
                    <span className="font-display text-xs sm:text-base font-black text-white tracking-wider">
                      × {formattedCoins}
                    </span>
                  </div>
                </div>

                {onClose && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playBlip();
                      onClose();
                    }}
                    aria-label="Close Developers and return to Main Menu"
                    title="Return to Main Menu"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#180c36]/95 hover:bg-rose-600/90 border-2 border-purple-400/80 hover:border-rose-300 text-purple-100 hover:text-white flex items-center justify-center shadow-[0_0_16px_rgba(168,85,247,0.4)] hover:shadow-[0_0_18px_rgba(244,63,94,0.65)] transition cursor-pointer shrink-0 active:scale-95"
                  >
                    <X size={18} strokeWidth={2.5} />
                  </button>
                )}
              </div>
            </div>

            {/* Mobile stacked heading */}
            <div className="flex md:hidden items-center justify-center gap-2 text-center pt-0.5 px-2">
              <TitleSparkle />
              <h1 className="font-['Press_Start_2P',monospace] text-[clamp(0.95rem,4.9vw,1.35rem)] leading-[1.35] text-[#fef08a] tracking-wide uppercase [text-shadow:0_3px_0_#92400e,0_5px_0_#2e1065,0_0_22px_rgba(250,204,21,0.55)]">
                MEET THE DEV SQUAD
              </h1>
              <TitleSparkle />
            </div>

            {/* Glowing Cyan Chamfered Subtitle */}
            <div className="flex justify-center px-2">
              <div className="dev-badge-chamfer inline-flex p-[2px] bg-linear-to-r from-[#06b6d4] via-[#67e8f9] to-[#06b6d4] shadow-[0_0_22px_rgba(34,211,238,0.48)]">
                <p className="dev-badge-chamfer inline-block px-4 sm:px-8 py-2 bg-[#06152d]/95 font-mono text-[9.5px] sm:text-xs md:text-[13px] font-bold tracking-[0.12em] text-[#e0f2fe] uppercase text-center">
                  THE CODE CREW BEHIND THE FESTIVAL EXPERIENCE
                </p>
              </div>
            </div>
          </div>

          {/* ================= MOBILE (< sm): SMOOTH SWIPE SNAP-CAROUSEL ================= */}
          <div className="w-full sm:hidden flex flex-col items-center gap-3.5">
            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              className="dev-carousel w-full flex overflow-x-auto snap-x snap-mandatory gap-4 px-[9vw] py-2 scroll-smooth"
              aria-label="Developer cards carousel"
            >
              {developersData.map((dev, index) => (
                <div
                  key={dev.id}
                  className="w-[80vw] max-w-[300px] shrink-0 snap-center"
                >
                  <DeveloperCard
                    developer={dev}
                    index={index}
                    isFlipped={Boolean(flippedIds[dev.id])}
                    onToggle={() => handleToggleCard(dev.id)}
                  />
                </div>
              ))}
            </div>

            {/* Carousel Controls: Prev | Dots (1 / 4) | Next */}
            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide - 1)}
                disabled={activeSlide === 0}
                aria-label="Previous developer"
                className="w-9 h-9 rounded-full bg-[#150b33] border border-purple-400/70 text-purple-100 flex items-center justify-center disabled:opacity-35 active:scale-95 transition cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2">
                {developersData.map((dev, idx) => (
                  <button
                    key={dev.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`View ${dev.name}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === activeSlide
                        ? 'w-7 bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.8)]'
                        : 'w-2.5 bg-purple-500/50 hover:bg-purple-400'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide + 1)}
                disabled={activeSlide === developersData.length - 1}
                aria-label="Next developer"
                className="w-9 h-9 rounded-full bg-[#150b33] border border-purple-400/70 text-purple-100 flex items-center justify-center disabled:opacity-35 active:scale-95 transition cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* ================= TABLET & DESKTOP (sm+): 2x2 TABLET / 4-COL DESKTOP ================= */}
          <div className="hidden sm:grid w-full max-w-[1090px] sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 items-stretch pt-1">
            {developersData.map((dev, index) => (
              <DeveloperCard
                key={dev.id}
                developer={dev}
                index={index}
                isFlipped={Boolean(flippedIds[dev.id])}
                onToggle={() => handleToggleCard(dev.id)}
              />
            ))}
          </div>

          {/* Flip Instruction */}
          <div className="flex items-center justify-center gap-3 pt-1">
            <RotateCcw size={16} className="text-[#fde047] drop-shadow-[0_0_10px_rgba(250,204,21,0.85)]" aria-hidden="true" />
            <p className="font-mono text-[11px] sm:text-sm font-bold tracking-[0.16em] text-white uppercase text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              <span className="sm:hidden">TAP CARD TO FLIP • SWIPE FOR MORE</span>
              <span className="hidden sm:inline">CLICK CARD TO FLIP</span>
            </p>
            <RotateCw size={16} className="text-[#fde047] drop-shadow-[0_0_10px_rgba(250,204,21,0.85)]" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Persistent Footer below the Developers stage */}
      <Footer onNavigate={onNavigate} />
    </section>
  );
}
