import React, { useState, useEffect } from 'react';
import { soundEngine } from '../../game/systems/SoundEngine';

const RPG_FAQS = [
  {
    id: 1,
    question: 'WHAT IS REVERIE 2K27?',
    answer:
      'REVERIE 2K27 is the annual techno-cultural festival of IIIT Kota! A 4-day convergence of 18 competitions, hackathons, robotics, cultural showcases, and live nights.'
  },
  {
    id: 2,
    question: 'WHEN & WHERE IS IT?',
    answer:
      'Feb 18–21, 2027 (Thursday to Sunday) at the IIIT Kota Permanent Campus, Ranpur, Kota, Rajasthan — 325003.'
  },
  {
    id: 3,
    question: 'HOW DO I REGISTER?',
    answer:
      'Registrations are currently marked "Registration Opening Soon". Official registration links will be published on each event card once live.'
  },
  {
    id: 4,
    question: 'WHO CAN PARTICIPATE?',
    answer:
      'Students from recognized colleges and universities across India are welcome to participate. Specific team sizes and eligibility rules are listed on each event page.'
  },
  {
    id: 5,
    question: 'WHAT ARE THE PRIZES?',
    answer:
      'Individual event prize details are listed on each event card. Official 2K27 total prize pool announcements are pending confirmation.'
  }
];

export function RpgFaqSanctuary({ onAdvanceStage, onClose, onBackToMap }) {
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [displayedAnswer, setDisplayedAnswer] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const currentFaq = RPG_FAQS[activeQuestionIndex] || RPG_FAQS[0];

  useEffect(() => {
    let index = 0;
    const text = currentFaq.answer;

    const timer = setInterval(() => {
      index++;
      if (index <= text.length) {
        setDisplayedAnswer(text.slice(0, index));
        if (index % 4 === 0) soundEngine.playBlip();
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [activeQuestionIndex, currentFaq.answer]);

  const selectQuestion = (index) => {
    soundEngine.playBlip();
    setDisplayedAnswer('');
    setIsTyping(true);
    setActiveQuestionIndex(index);
  };

  const handleNextQuestion = () => {
    soundEngine.playBlip();
    setDisplayedAnswer('');
    setIsTyping(true);
    setActiveQuestionIndex((i) => (i + 1) % RPG_FAQS.length);
  };

  return (
    <div
      onClick={() => {
        if (isTyping) {
          setDisplayedAnswer(currentFaq.answer);
          setIsTyping(false);
        }
      }}
      className="relative w-full h-full flex flex-col items-center justify-between p-3 sm:p-5 text-white select-none overflow-y-auto"
      style={{ background: 'radial-gradient(ellipse at top, #220b45 0%, #110624 55%, #06020e 100%)' }}
    >
      {/* Subtle Arcane Grid Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(168,85,247,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.25) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* TOP BAR */}
      <div className="relative z-10 flex items-center justify-between w-full max-w-4xl pb-2 shrink-0">
        <div>
          {onBackToMap && (
            <button
              type="button"
              onClick={onBackToMap}
              className="px-3 py-2 min-h-9.5 rounded-xl bg-purple-950/90 border border-purple-400 text-yellow-300 font-display text-xs font-black cursor-pointer hover:bg-purple-900"
            >
              ← STAGE MAP
            </button>
          )}
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-black text-cyan-300 tracking-widest drop-shadow-[0_4px_0_#6d28d9]">
          FAQ ORACLE
        </h1>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="min-w-9.5 min-h-9.5 px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-display text-xs font-black cursor-pointer"
            aria-label="Close FAQ"
          >
            ✕
          </button>
        ) : (
          <div className="w-10" />
        )}
      </div>

      {/* ORNATE GOLDEN RPG DIALOGUE FRAME */}
      <div className="relative z-10 w-full max-w-4xl bg-[#15082a]/95 rounded-2xl border-3 border-amber-400 shadow-[0_0_45px_rgba(245,158,11,0.4)] p-4 sm:p-6 flex flex-col gap-4 my-auto">
        {/* Corner Accents */}
        <div className="absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-yellow-200 pointer-events-none" />
        <div className="absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-yellow-200 pointer-events-none" />
        <div className="absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-yellow-200 pointer-events-none" />
        <div className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-yellow-200 pointer-events-none" />

        {/* Top Half: Oracle Character + Question Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          {/* Left: Oracle Sanctuary Frame */}
          <div
            className="sm:col-span-5 relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-amber-400/80 shadow-inner overflow-hidden"
            style={{ background: 'radial-gradient(circle at center, #3b1578 0%, #1e0b3b 70%)' }}
          >
            <div className="px-3.5 py-1 rounded-full bg-purple-950/90 border border-pink-400 text-pink-200 font-display text-xs font-black tracking-widest uppercase mb-2 shadow-[0_0_12px_rgba(244,114,182,0.5)]">
              FESTIVAL ORACLE
            </div>

            {/* Enhanced Pixel-Art Oracle with Arcane Halo & Floating Staff */}
            <div className="relative w-36 h-36 flex items-center justify-center">
              <div className="absolute w-28 h-28 rounded-full bg-cyan-500/15 blur-xl pointer-events-none" />
              <svg width="112" height="126" viewBox="0 0 64 72" className="filter drop-shadow-[0_6px_14px_rgba(0,0,0,0.85)]">
                {/* Arcane Halo Ring */}
                <circle cx="34" cy="36" r="26" fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
                {/* Magic Staff */}
                <rect x="8" y="14" width="4" height="52" rx="2" fill="#92400e" stroke="#451a03" strokeWidth="1" />
                <circle cx="10" cy="11" r="7" fill="#06b6d4" opacity="0.35" />
                <circle cx="10" cy="11" r="5" fill="#22d3ee" />
                <circle cx="10" cy="11" r="2.2" fill="#ffffff" />
                {/* Hat */}
                <polygon points="20,24 36,3 48,24" fill="#6d28d9" stroke="#3b0764" strokeWidth="1.2" />
                <polygon points="30,8 36,3 40,9" fill="#a855f7" />
                <ellipse cx="34" cy="24" rx="16" ry="4" fill="#7c3aed" stroke="#fbbf24" strokeWidth="1" />
                {/* Face & Glowing Eyes */}
                <rect x="26" y="25" width="16" height="11" rx="2" fill="#fed7aa" />
                <rect x="29" y="28" width="3" height="3" rx="0.5" fill="#22d3ee" />
                <rect x="36" y="28" width="3" height="3" rx="0.5" fill="#22d3ee" />
                {/* Beard */}
                <polygon points="24,33 44,33 39,50 34,54 29,50" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.6" />
                {/* Robes & Gold Trim */}
                <polygon points="21,38 47,38 54,68 14,68" fill="#4c1d95" stroke="#2e1065" strokeWidth="1.2" />
                <rect x="32" y="38" width="4" height="30" fill="#fbbf24" />
                <polygon points="18,41 11,50 19,50" fill="#6d28d9" />
                <circle cx="12" cy="50" r="3" fill="#fed7aa" />
                <polygon points="50,41 57,50 49,50" fill="#6d28d9" />
                <circle cx="55" cy="50" r="3" fill="#fed7aa" />
              </svg>
            </div>
          </div>

          {/* Right: Question Menu */}
          <div className="sm:col-span-7 flex flex-col justify-center space-y-2">
            <span className="font-display text-xs sm:text-sm text-yellow-300 font-black tracking-wider uppercase mb-1">
              Select a Question:
            </span>

            <div className="space-y-1.5">
              {RPG_FAQS.map((faq, idx) => {
                const isSelected = activeQuestionIndex === idx;
                return (
                  <button
                    key={faq.id}
                    type="button"
                    onClick={() => selectQuestion(idx)}
                    className={`w-full text-left cursor-pointer px-3 py-2.5 rounded-xl transition-all font-display text-xs sm:text-sm font-bold flex items-center gap-2 ${
                      isSelected
                        ? 'text-yellow-200 bg-yellow-400/15 border border-yellow-400/80 shadow-[0_0_12px_rgba(250,204,21,0.25)]'
                        : 'text-slate-200 hover:text-white hover:bg-purple-900/40 border border-transparent'
                    }`}
                  >
                    <span className={`text-xs ${isSelected ? 'text-yellow-400' : 'text-purple-400'}`}>
                      {isSelected ? '▶' : '•'}
                    </span>
                    <span>{faq.question}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Half: Readable Speech Box */}
        <div className="relative w-full rounded-xl bg-[#090314] border-2 border-amber-400 p-4 sm:p-5 min-h-24 flex flex-col justify-between shadow-inner">
          <p className="text-sm sm:text-base text-slate-100 font-body font-medium leading-relaxed">
            &ldquo;{displayedAnswer}&rdquo;
            {isTyping && <span className="inline-block w-2 h-4 bg-cyan-400 ml-1 animate-pulse align-middle" />}
          </p>
          <div className="flex items-center justify-between text-xs text-slate-400 mt-2">
            <span>{isTyping ? 'Click anywhere to skip typing' : 'Answer complete'}</span>
            <span className="text-yellow-300 font-bold">▼</span>
          </div>
        </div>
      </div>

      {/* BOTTOM ACTION BAR */}
      <div className="relative z-10 flex items-center justify-center gap-4 pt-3 pb-1 shrink-0">
        <button
          type="button"
          onClick={handleNextQuestion}
          className="px-6 py-2.5 min-h-11 rounded-xl bg-linear-to-b from-yellow-400 to-amber-500 border-2 border-yellow-200 text-slate-950 font-display text-xs sm:text-sm font-black uppercase tracking-wider shadow-[0_4px_0_#78350f] hover:brightness-110 active:translate-y-0.5 cursor-pointer transition"
        >
          Next Question
        </button>

        {onAdvanceStage && (
          <button
            type="button"
            onClick={onAdvanceStage}
            className="px-6 py-2.5 min-h-11 rounded-xl bg-linear-to-b from-pink-500 to-rose-600 border-2 border-pink-300 text-white font-display text-xs sm:text-sm font-black uppercase tracking-wider shadow-[0_4px_0_#831843] hover:brightness-110 active:translate-y-0.5 cursor-pointer transition"
          >
            Next Stage ➔
          </button>
        )}
      </div>
    </div>
  );
}
