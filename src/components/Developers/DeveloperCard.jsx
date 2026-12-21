import React from 'react';

const CARD_ACCENTS = {
  warm: {
    border: 'linear-gradient(180deg, #38bdf8 0%, #8b5cf6 52%, #22d3ee 100%)',
    glow: '0 0 24px rgba(56, 189, 248, 0.36), 0 14px 32px rgba(0, 0, 0, 0.72)',
    badgeBg: 'linear-gradient(90deg, #1d4ed8 0%, #6d28d9 100%)',
    badgeBorder: '#38bdf8',
    portraitBg: 'radial-gradient(circle at 30% 20%, #0ea5e955 0%, #1e1b4b 48%, #090418 100%)',
    bokeh1: '#38bdf8',
    bokeh2: '#c084fc',
    rim: '#38bdf8',
    chipBg: 'rgba(14, 165, 233, 0.14)',
    interior: 'linear-gradient(180deg, #131b4a 0%, #110b30 56%, #08041a 100%)'
  },
  amber: {
    border: 'linear-gradient(180deg, #f472b6 0%, #a855f7 52%, #ec4899 100%)',
    glow: '0 0 24px rgba(236, 72, 153, 0.4), 0 14px 32px rgba(0, 0, 0, 0.72)',
    badgeBg: 'linear-gradient(90deg, #a21caf 0%, #6d28d9 100%)',
    badgeBorder: '#f472b6',
    portraitBg: 'radial-gradient(circle at 70% 20%, #ec489955 0%, #3b0764 48%, #0b0419 100%)',
    bokeh1: '#fde047',
    bokeh2: '#f472b6',
    rim: '#f472b6',
    chipBg: 'rgba(236, 72, 153, 0.14)',
    interior: 'linear-gradient(180deg, #250e42 0%, #16092e 56%, #090419 100%)'
  },
  cool: {
    border: 'linear-gradient(180deg, #fbbf24 0%, #9333ea 52%, #f59e0b 100%)',
    glow: '0 0 24px rgba(251, 191, 36, 0.34), 0 14px 32px rgba(0, 0, 0, 0.72)',
    badgeBg: 'linear-gradient(90deg, #b45309 0%, #6d28d9 100%)',
    badgeBorder: '#fbbf24',
    portraitBg: 'radial-gradient(circle at 38% 18%, #f59e0b55 0%, #2e1065 48%, #090418 100%)',
    bokeh1: '#fde047',
    bokeh2: '#a855f7',
    rim: '#fbbf24',
    chipBg: 'rgba(245, 158, 11, 0.14)',
    interior: 'linear-gradient(180deg, #21143d 0%, #120a2c 56%, #090418 100%)'
  },
  indigo: {
    border: 'linear-gradient(180deg, #34d399 0%, #7c3aed 52%, #22d3ee 100%)',
    glow: '0 0 24px rgba(52, 211, 153, 0.34), 0 14px 32px rgba(0, 0, 0, 0.72)',
    badgeBg: 'linear-gradient(90deg, #047857 0%, #4c1d95 100%)',
    badgeBorder: '#34d399',
    portraitBg: 'radial-gradient(circle at 65% 20%, #10b98155 0%, #1e1b4b 48%, #080417 100%)',
    bokeh1: '#34d399',
    bokeh2: '#38bdf8',
    rim: '#34d399',
    chipBg: 'rgba(16, 185, 129, 0.14)',
    interior: 'linear-gradient(180deg, #0f203d 0%, #100b2f 56%, #080418 100%)'
  }
};

/* Clean, premium cyber-emblem portrait placeholder (no creepy face slit, zero overlap!) */
function PortraitPlaceholder({ name, themeKey = 'warm', index = 0 }) {
  const theme = CARD_ACCENTS[themeKey] || CARD_ACCENTS.warm;
  const initials = (name || 'DV')
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const slotNum = String(index + 1).padStart(2, '0');

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden px-3"
      style={{ background: theme.portraitBg }}
    >
      {/* Ambient studio neon bokeh */}
      <span
        className="absolute w-28 h-28 rounded-full blur-2xl opacity-50 -top-8 -left-8"
        style={{ background: theme.bokeh1 }}
      />
      <span
        className="absolute w-32 h-32 rounded-full blur-2xl opacity-35 -bottom-10 -right-10"
        style={{ background: theme.bokeh2 }}
      />

      {/* Crisp fine cyber grid overlay */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `linear-gradient(${theme.rim}40 1px, transparent 1px), linear-gradient(90deg, ${theme.rim}30 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }}
      />

      {/* Subtle diagonal scan sheen */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 4px)'
        }}
      />

      {/* Top-right slot index badge */}
      <span
        className="absolute top-2 right-2 px-1.5 py-0.5 rounded-xs font-['Press_Start_2P',monospace] text-[7px] border"
        style={{
          color: theme.rim,
          borderColor: `${theme.rim}77`,
          background: 'rgba(6, 4, 20, 0.72)'
        }}
      >
        #{slotNum}
      </span>

      {/* Glowing octagonal developer monogram crest */}
      <div className="relative flex flex-col items-center justify-center gap-3 -mt-2">
        <div
          className="relative w-24 h-24 sm:w-26 sm:h-26 flex items-center justify-center"
          style={{ filter: `drop-shadow(0 0 18px ${theme.rim}88)` }}
        >
          {/* Rotating dashed halo ring */}
          <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full dev-crest-ring" aria-hidden="true">
            <polygon
              points="36,6 84,6 114,36 114,84 84,114 36,114 6,84 6,36"
              fill="none"
              stroke={theme.rim}
              strokeWidth="2"
              strokeDasharray="10 6"
              opacity="0.7"
            />
          </svg>
          {/* Inner glossy octagon crest */}
          <div
            className="w-[74px] h-[74px] sm:w-[80px] sm:h-[80px] dev-portrait-chamfer p-[2px]"
            style={{ background: theme.border }}
          >
            <div className="w-full h-full dev-portrait-chamfer bg-linear-to-b from-[#170f3a] to-[#080417] flex items-center justify-center">
              <span
                className="font-display text-2xl sm:text-[26px] font-black tracking-[0.06em]"
                style={{
                  color: '#fef9c3',
                  textShadow: `0 0 14px ${theme.rim}`
                }}
              >
                {initials}
              </span>
            </div>
          </div>
        </div>

        {/* Clean separated code tag badge (zero overlap!) */}
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-display text-[9px] font-bold tracking-[0.18em] uppercase border"
          style={{
            background: theme.chipBg,
            borderColor: `${theme.rim}66`,
            color: '#e2e8f0'
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: theme.rim }} />
          Photo Coming Soon
        </span>
      </div>
    </div>
  );
}

/* Crisp 4-point star flare inside portrait corner */
function PortraitSparkle() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="pointer-events-none absolute top-2 left-2 w-5 h-5 z-10 drop-shadow-[0_0_8px_rgba(253,224,71,0.95)]"
      aria-hidden="true"
    >
      <path
        d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z"
        fill="#fde047"
      />
      <circle cx="12" cy="12" r="2.6" fill="#ffffff" />
      <circle cx="19" cy="5" r="1.4" fill="#fef08a" />
    </svg>
  );
}

/* Crisp glowing Space Invader emblem on card back */
function InvaderEmblem({ className = 'w-9 h-7', uid = 'inv' }) {
  const gradId = `invGrad-${uid}`;
  return (
    <svg
      viewBox="0 0 11 8"
      className={className}
      style={{ shapeRendering: 'crispEdges' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M2 0h1v1H2zM8 0h1v1H8zM3 1h1v1H3zM7 1h1v1H7zM2 2h7v1H2zM1 3h2v1H1zM4 3h3v1H4zM8 3h2v1H8zM0 4h11v1H0zM0 5h1v2H0zM2 5h7v1H2zM10 5h1v2h-1zM2 6h1v1H2zM8 6h1v1H8zM3 7h2v1H3zM6 7h2v1H6z"
      />
    </svg>
  );
}

/* Standalone ultra-sharp colorful tech stack icons (fixed CSS3 '3' glyph!) */
function TechLogo({ id }) {
  switch (id) {
    case 'html':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-label="HTML5">
          <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#e44d26" />
          <path d="M12 3.6v16.7l6-1.6 1.3-15.1H12z" fill="#f16529" />
          <path d="M12 9.4H8.6l-.2-2.3H12V4.9H6l.6 6.7H12V9.4zm0 5.9l-2.5-.7-.2-1.8H7.1l.3 3.5 4.6 1.3v-2.3z" fill="#ebebeb" />
          <path d="M12 9.4v2.2h3.1l-.3 3-2.8.7v2.3l4.6-1.3.6-6.9H12zm0-4.5v2.2h5.5l.2-2.2H12z" fill="#fff" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-label="CSS3">
          <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#264de4" />
          <path d="M12 3.6v16.7l6-1.6 1.3-15.1H12z" fill="#2965f1" />
          {/* Crisp white '3' for CSS3 */}
          <path d="M6.4 5h11.2l-.3 2.3H9.3l.2 2.1h7.5l-.6 6.6L12 17.5 7.6 16l-.3-3.2h2.2l.2 1.6 2.3.7 2.3-.7.2-2.7H7.3L6.4 5z" fill="#ffffff" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-label="React">
          <circle cx="12" cy="12" r="2.2" fill="#61dafb" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" fill="none" stroke="#61dafb" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" fill="none" stroke="#61dafb" strokeWidth="1.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" fill="none" stroke="#61dafb" strokeWidth="1.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-label="Tailwind CSS">
          <path d="M12 6c-2.7 0-4.4 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4.9.9 2 2 4.6 2 2.7 0 4.4-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.7 7.1 14.6 6 12 6zm-5 6c-2.7 0-4.4 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4.9.9 2 2 4.6 2 2.7 0 4.4-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-.9-.9-2-2-4.6-2z" fill="#38bdf8" />
        </svg>
      );
    case 'js':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-label="JavaScript">
          <path d="M12 2L3.5 6.8v10.4L12 22l8.5-4.8V6.8L12 2z" fill="#182b18" stroke="#68d391" strokeWidth="1.8" />
          <text x="12" y="15.5" textAnchor="middle" fill="#bef264" style={{ fontFamily: 'Oxanium, sans-serif', fontSize: '9.5px', fontWeight: 800 }}>JS</text>
        </svg>
      );
    case 'ts':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-label="TypeScript">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178c6" />
          <text x="12.5" y="16.2" textAnchor="middle" fill="#ffffff" style={{ fontFamily: 'Oxanium, sans-serif', fontSize: '10.5px', fontWeight: 800 }}>TS</text>
        </svg>
      );
    case 'mongo':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-label="MongoDB">
          <path d="M12 2c.2 1.7 5 5.4 5 11.4 0 4.2-2.6 6.8-4.5 8l-.5.6-.5-.6C9.6 20.2 7 17.6 7 13.4 7 7.4 11.8 3.7 12 2z" fill="#47a248" />
          <path d="M12 2c.2 1.7 5 5.4 5 11.4 0 4.2-2.6 6.8-4.5 8l-.5.6V2z" fill="#68d391" />
          <rect x="11.6" y="15.5" width="0.8" height="6" fill="#ecfdf5" />
        </svg>
      );
    case 'postgres':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-label="PostgreSQL">
          <path d="M12 3C7.6 3 4.5 5.8 4.5 10c0 2.6 1 4.6 2.6 5.6.2 1.7.7 4 2.4 4.8 1 .4 1.9-.1 2.2-1 .3.3.8.5 1.3.5.9 0 1.6-.6 1.9-1.5 1.6-.6 2.9-1.5 3.6-2.9.6-1.2 1-3 1-5.5C19.5 5.8 16.4 3 12 3z" fill="#336791" stroke="#e2e8f0" strokeWidth="1" />
          <circle cx="9.6" cy="9.2" r="1.15" fill="#ffffff" />
          <circle cx="14.4" cy="9.2" r="1.15" fill="#ffffff" />
          <path d="M11 12.2c.6 1.4 1.8 2.6 1.6 4.8-.1 1-.6 1.6-1.2 1.6" fill="none" stroke="#f1f5f9" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-label="Python">
          <path d="M11.9 2.5C8.5 2.5 8.7 4 8.7 4v2.1h3.5v.8H7.2S4.8 6.6 4.8 10.1s2.1 3.4 2.1 3.4h1.3v-1.7s-.1-2.1 2.1-2.1h3.6s2 0 2-2V4.5s.3-2-4-2zm-1.6 1.3a.8.8 0 110 1.6.8.8 0 010-1.6z" fill="#3b82f6" />
          <path d="M12.1 21.5c3.4 0 3.2-1.5 3.2-1.5v-2.1h-3.5v-.8h5s2.4.3 2.4-3.2-2.1-3.4-2.1-3.4h-1.3v1.7s.1 2.1-2.1 2.1h-3.6s-2 0-2 2v3.2s-.3 2 4 2zm1.6-1.3a.8.8 0 110-1.6.8.8 0 010 1.6z" fill="#facc15" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-label="Figma">
          <path d="M8.5 3H12v6H8.5a3 3 0 010-6z" fill="#f24e1e" />
          <path d="M12 3h3.5a3 3 0 010 6H12V3z" fill="#ff7262" />
          <path d="M8.5 9H12v6H8.5a3 3 0 010-6z" fill="#a259ff" />
          <circle cx="15" cy="12" r="3" fill="#1abcfe" />
          <path d="M8.5 15H12v3a3 3 0 11-3.5-3z" fill="#0acf83" />
        </svg>
      );
    case 'node':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-label="Node.js">
          <path d="M12 2L3.5 6.8v10.4L12 22l8.5-4.8V6.8L12 2z" fill="#3c873a" />
          <text x="12" y="15.2" textAnchor="middle" fill="#fff" style={{ fontFamily: 'Oxanium, sans-serif', fontSize: '7.5px', fontWeight: 800 }}>NODE</text>
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-label="Git">
          <rect x="4" y="4" width="16" height="16" rx="2" transform="rotate(45 12 12)" fill="#f05032" />
          <path d="M10.5 6.5l1.5 1.5m0 0v6m0-6l2.5 2.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="8" r="1.4" fill="#fff" />
          <circle cx="12" cy="14.5" r="1.4" fill="#fff" />
          <circle cx="14.6" cy="10.6" r="1.4" fill="#fff" />
        </svg>
      );
    default:
      return null;
  }
}

function GitHubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#0ea5e9" />
      <path d="M7.5 10v7.2M7.5 7v.1" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M11.6 17.2v-7.2m0 2.1c.6-1.4 1.8-2.1 3.1-2.1 1.8 0 2.8 1.2 2.8 3.2v4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Razor-sharp chamfered gold corner brackets with stud dots */
function FrameGoldCorners() {
  return (
    <svg
      viewBox="0 0 240 372"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 w-full h-full z-20 drop-shadow-[0_0_6px_rgba(250,204,21,0.8)]"
      aria-hidden="true"
    >
      <path d="M 10 2 L 46 2 L 46 6.5 L 12 6.5 L 6.5 12 L 6.5 46 L 2 46 L 2 10 Z" fill="#fde047" />
      <path d="M 230 2 L 194 2 L 194 6.5 L 228 6.5 L 233.5 12 L 233.5 46 L 238 46 L 238 10 Z" fill="#fde047" />
      <path d="M 10 370 L 46 370 L 46 365.5 L 12 365.5 L 6.5 360 L 6.5 326 L 2 326 L 2 362 Z" fill="#fde047" />
      <path d="M 230 370 L 194 370 L 194 365.5 L 228 365.5 L 233.5 360 L 233.5 326 L 238 326 L 238 362 Z" fill="#fde047" />
      {/* Tiny corner diamond studs */}
      <rect x="11" y="11" width="3.5" height="3.5" fill="#fef08a" transform="rotate(45 12.75 12.75)" />
      <rect x="225.5" y="11" width="3.5" height="3.5" fill="#fef08a" transform="rotate(45 227.25 12.75)" />
      <rect x="11" y="357.5" width="3.5" height="3.5" fill="#fef08a" transform="rotate(45 12.75 359.25)" />
      <rect x="225.5" y="357.5" width="3.5" height="3.5" fill="#fef08a" transform="rotate(45 227.25 359.25)" />
    </svg>
  );
}

export function DeveloperCard({ developer, isFlipped, onToggle, index = 0 }) {
  const accent = CARD_ACCENTS[developer.avatarTheme] || CARD_ACCENTS.warm;

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle?.();
    }
  };

  const stopFlip = (e) => e.stopPropagation();

  const renderSocial = (url, label, IconComp, textFallback) => {
    if (url) {
      return (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={stopFlip}
          aria-label={`${developer.name} on ${label}`}
          className="inline-flex items-center gap-2 text-slate-100 hover:text-yellow-300 transition"
        >
          <IconComp className="w-5 h-5 shrink-0" />
          {textFallback && (
            <span className="font-mono text-[10.5px] truncate">{textFallback}</span>
          )}
        </a>
      );
    }

    return (
      <span
        title={`${label} link placeholder`}
        className="inline-flex items-center gap-2 text-slate-100/90"
      >
        <IconComp className="w-5 h-5 shrink-0" />
        {textFallback && (
          <span className="font-mono text-[10.5px] text-slate-200/85 truncate">{textFallback}</span>
        )}
      </span>
    );
  };

  return (
    <div
      className="dev-card-scene group w-full h-[435px] sm:h-[448px] lg:h-[456px]"
      style={{ '--card-delay': `${index * 0.14}s` }}
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`${developer.name} card. ${isFlipped ? 'Showing bio. Activate to flip front.' : 'Showing profile. Activate to flip back.'}`}
        onClick={onToggle}
        onKeyDown={handleKeyDown}
        className={`dev-card-inner relative w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-yellow-400 focus-visible:outline-offset-4 ${
          isFlipped ? 'is-flipped' : ''
        }`}
      >
        {/* ================= FRONT FACE ================= */}
        <div className="dev-card-face dev-card-front">
          <div
            className="dev-card-chamfer relative w-full h-full p-[3px] bg-[#05020f]"
            style={{ boxShadow: accent.glow }}
          >
            <div
              className="dev-holo-wrap dev-card-chamfer relative w-full h-full p-[4px]"
              style={{ '--card-border-grad': accent.border }}
            >
              <FrameGoldCorners />

              {/* Hover corner flares */}
              <span className="dev-holo-flare -top-1 -left-1" aria-hidden="true" />
              <span className="dev-holo-flare top-1/2 -right-1" aria-hidden="true" />
              <span className="dev-holo-flare -bottom-1 -left-1" aria-hidden="true" />

              <div
                className="dev-card-chamfer relative w-full h-full px-3.5 pt-3.5 pb-3 flex flex-col items-center justify-between overflow-hidden"
                style={{ background: accent.interior }}
              >
                {/* Subtle circuit dot texture on bottom info area */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 opacity-20 bg-[radial-gradient(circle,rgba(255,255,255,0.45)_1px,transparent_1px)] bg-size-[14px_14px]" />

                {/* Glossy diagonal foil sheen sweep on hover */}
                <div className="dev-foil-sheen pointer-events-none absolute inset-0 z-20" aria-hidden="true" />

                {/* Fine inner rim */}
                <div className="pointer-events-none absolute inset-[5px] dev-card-chamfer border border-white/15" />

                {/* Portrait with golden chamfered frame */}
                <div className="relative z-10 w-full h-[224px] sm:h-[234px] lg:h-[240px] p-[3px] bg-linear-to-b from-[#fef08a] via-[#f59e0b] to-[#b45309] dev-portrait-chamfer shadow-[0_0_20px_rgba(250,204,21,0.3)]">
                  <div className="relative w-full h-full bg-[#070312] dev-portrait-chamfer overflow-hidden">
                    <PortraitSparkle />
                    {developer.avatar ? (
                      <img
                        src={developer.avatar}
                        alt={developer.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <PortraitPlaceholder
                        name={developer.name}
                        themeKey={developer.avatarTheme}
                        index={index}
                      />
                    )}
                  </div>
                </div>

                {/* Developer Name + Glowing Role Badge */}
                <div className="relative z-10 w-full pt-1.5 flex flex-col items-center gap-2">
                  <h3 className="font-['Press_Start_2P',monospace] text-[10.5px] leading-[1.35] text-[#fef08a] uppercase text-center min-h-[1.9rem] flex items-center justify-center [text-shadow:0_2px_0_#3b0764,0_0_12px_rgba(250,204,21,0.38)]">
                    {developer.name}
                  </h3>

                  <span
                    className="dev-badge-chamfer inline-flex p-[1.5px] shadow-[0_0_14px_rgba(168,85,247,0.45)]"
                    style={{ background: accent.badgeBorder }}
                  >
                    <span
                      className="dev-badge-chamfer inline-block px-5 py-1 text-white font-display text-[11px] font-black tracking-[0.16em] uppercase"
                      style={{ background: accent.badgeBg }}
                    >
                      {developer.role}
                    </span>
                  </span>
                </div>

                {/* Standalone Colorful Tech Logos Row */}
                <div className="relative z-10 flex items-center justify-center gap-3 py-1">
                  {developer.techStack.map((techId) => (
                    <span
                      key={techId}
                      className="inline-flex items-center justify-center drop-shadow-[0_3px_8px_rgba(0,0,0,0.75)] transition-transform duration-200 group-hover:scale-110"
                    >
                      <TechLogo id={techId} />
                    </span>
                  ))}
                </div>

                {/* Divider + GitHub | LinkedIn */}
                <div className="relative z-10 w-full flex flex-col items-center gap-2">
                  <div className="w-[88%] h-px bg-linear-to-r from-transparent via-purple-300/65 to-transparent" />
                  <div className="flex items-center justify-center gap-3.5 text-white">
                    {renderSocial(developer.github, 'GitHub', GitHubIcon)}
                    <span className="w-px h-4 bg-white/30" aria-hidden="true" />
                    {renderSocial(developer.linkedin, 'LinkedIn', LinkedInIcon)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BACK FACE ================= */}
        <div className="dev-card-face dev-card-back">
          <div
            className="dev-card-chamfer relative w-full h-full p-[3px] bg-[#05020f]"
            style={{ boxShadow: '0 0 26px rgba(250, 204, 21, 0.35), 0 14px 34px rgba(0,0,0,0.78)' }}
          >
            <div className="dev-card-chamfer relative w-full h-full p-[4px] bg-linear-to-b from-[#fef08a] via-[#f59e0b] to-[#ca8a04]">
              <div className="dev-card-chamfer relative w-full h-full bg-[radial-gradient(circle_at_80%_18%,#2e1065_0%,#12092e_48%,#080418_100%)] px-4 py-5 flex flex-col justify-between overflow-hidden">
                <div className="pointer-events-none absolute inset-0 opacity-35 bg-[linear-gradient(rgba(168,85,247,0.34)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.24)_1px,transparent_1px)] bg-size-[22px_22px]" />

                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div className="flex flex-col items-start gap-2.5">
                    <h3 className="font-['Press_Start_2P',monospace] text-[12.5px] leading-[1.4] text-[#fef08a] uppercase text-left [text-shadow:0_2px_0_#3b0764,0_0_12px_rgba(250,204,21,0.38)]">
                      {developer.name}
                    </h3>
                    <span
                      className="dev-badge-chamfer inline-flex p-[1.5px]"
                      style={{ background: accent.badgeBorder }}
                    >
                      <span
                        className="dev-badge-chamfer inline-block px-4 py-1 text-white font-display text-[11px] font-black tracking-[0.16em] uppercase"
                        style={{ background: accent.badgeBg }}
                      >
                        {developer.role}
                      </span>
                    </span>
                  </div>
                  <InvaderEmblem
                    uid={developer.id}
                    className="w-9 h-7 shrink-0 mt-1 drop-shadow-[0_0_12px_rgba(192,132,252,0.75)]"
                  />
                </div>

                <p className="relative z-10 font-mono text-[12px] leading-[1.6] text-slate-100 text-left my-2">
                  {developer.bio}
                </p>

                <div className="relative z-10 flex items-center justify-center gap-3.5 py-2">
                  {developer.techStack.map((techId) => (
                    <span
                      key={techId}
                      className="inline-flex items-center justify-center drop-shadow-[0_3px_8px_rgba(0,0,0,0.75)]"
                    >
                      <TechLogo id={techId} />
                    </span>
                  ))}
                </div>

                <div className="relative z-10 w-full h-px bg-linear-to-r from-purple-400/20 via-yellow-300/80 to-cyan-400/20" />

                <div className="relative z-10 flex flex-col items-start gap-2.5 pt-1 text-white">
                  {renderSocial(
                    developer.github,
                    'GitHub',
                    GitHubIcon,
                    developer.github ? developer.github.replace(/^https?:\/\//, '') : developer.githubText || 'github.com/pending'
                  )}
                  {renderSocial(
                    developer.linkedin,
                    'LinkedIn',
                    LinkedInIcon,
                    developer.linkedin ? developer.linkedin.replace(/^https?:\/\//, '') : developer.linkedinText || 'linkedin.com/in/pending'
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
