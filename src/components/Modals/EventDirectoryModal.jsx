import React, { useState, useMemo } from 'react';
import { X, Search, MapPin, ArrowRight, Swords, LayoutGrid } from 'lucide-react';
import { eventsData } from '../../data/events';
import { soundEngine } from '../../game/systems/SoundEngine';
import { EventArena } from '../Arcade/EventArena';

export function EventDirectoryModal({ onSelectEvent, onClose, initialCategory = 'all' }) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'arena'
  const [activeCategory, setActiveCategory] = useState(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  const [savedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('reverie_favorites') || '[]');
    } catch {
      return [];
    }
  });

  const categoryCounts = useMemo(() => {
    const counts = { all: eventsData.length, flagship: 0, technical: 0, cultural: 0, saved: savedIds.length };
    for (const ev of eventsData) {
      if (ev.category && counts[ev.category] !== undefined) {
        counts[ev.category] += 1;
      }
    }
    return counts;
  }, [savedIds]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return eventsData.filter((ev) => {
      const matchesCategory =
        activeCategory === 'all' ||
        (activeCategory === 'saved' ? savedIds.includes(ev.id) : ev.category === activeCategory);
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        ev.title.toLowerCase().includes(q) ||
        ev.tagline.toLowerCase().includes(q) ||
        ev.shortDesc.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery, savedIds]);

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'flagship': return 'text-purple-300 border-purple-500 bg-purple-950/70';
      case 'technical': return 'text-cyan-300 border-cyan-500 bg-cyan-950/70';
      case 'cultural': default: return 'text-pink-300 border-pink-500 bg-pink-950/70';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/90 backdrop-blur-lg">
      <div className="relative w-[96vw] max-w-5xl h-[90vh] h-[90dvh] flex flex-col bg-[#080514] border-2 sm:border-3 border-purple-500 rounded-2xl shadow-2xl shadow-purple-500/25 overflow-hidden">
        {/* Header with REVERIE Brand */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 p-4 sm:p-6 border-b border-purple-900/60 bg-[#120826] shrink-0">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2.5">
              <img src="/assets/branding/reverie_logo.png" alt="REVERIE" className="h-5 sm:h-6 w-auto object-contain shrink-0" />
              <h2 className="font-display text-lg sm:text-3xl font-black text-white truncate">
                2K27 EVENT DIRECTORY
              </h2>
            </div>
            <p className="font-body text-xs sm:text-sm text-yellow-300 font-bold uppercase tracking-wider">
              {eventsData.length} Competitions &amp; Festival Experiences • IIIT Kota
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 ml-auto">
            {/* View Mode Switcher */}
            <div className="p-1 rounded-xl bg-purple-950/80 border border-purple-600/60 flex items-center gap-1">
              <button
                onClick={() => { soundEngine.playBlip(); setViewMode('arena'); }}
                className={`px-3 py-1.5 rounded-lg font-display text-xs font-black uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'arena'
                    ? 'bg-yellow-400 text-black shadow-md scale-105'
                    : 'text-purple-300 hover:text-white'
                }`}
                title="Arcade Fighter Select View"
              >
                <Swords size={14} />
                <span>ARENA</span>
              </button>
              <button
                onClick={() => { soundEngine.playBlip(); setViewMode('grid'); }}
                className={`px-3 py-1.5 rounded-lg font-display text-xs font-black uppercase flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-purple-600 text-white shadow-md scale-105'
                    : 'text-purple-300 hover:text-white'
                }`}
                title="Complete Directory Grid View"
              >
                <LayoutGrid size={14} />
                <span>GRID</span>
              </button>
            </div>

            <button
              onClick={() => {
                soundEngine.playBlip();
                onClose();
              }}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-rose-900 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* View Mode Content */}
        {viewMode === 'arena' ? (
          <div className="flex-1 overflow-hidden flex flex-col">
            <EventArena onSelectEvent={onSelectEvent} initialCategory={activeCategory} />
          </div>
        ) : (
          <>
            {/* Filter & Search Bar */}
            <div className="p-4 sm:p-5 bg-[#100722] border-b border-purple-900/40 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5 shrink-0">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            {[
              { id: 'all', label: `ALL EVENTS (${categoryCounts.all})` },
              { id: 'flagship', label: `FLAGSHIP (${categoryCounts.flagship})` },
              { id: 'technical', label: `TECHNICAL (${categoryCounts.technical})` },
              { id: 'cultural', label: `CULTURAL (${categoryCounts.cultural})` },
              { id: 'saved', label: `SAVED (${categoryCounts.saved})` }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  soundEngine.playBlip();
                  setActiveCategory(tab.id);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-display font-bold shrink-0 transition-all ${
                  activeCategory === tab.id
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/40'
                    : 'bg-purple-950/60 text-slate-300 hover:bg-purple-900 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by event title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#180e33] border-2 border-purple-800 rounded-xl px-4 py-2 pl-10 text-sm font-body text-white placeholder-slate-400 focus:outline-none focus:border-pink-500 font-semibold"
            />
          </div>
        </div>

        {/* Events Grid */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredEvents.map((ev) => (
              <div 
                key={ev.id}
                className="bg-[#120826] border-2 border-purple-900/70 hover:border-pink-500 rounded-2xl p-5 flex flex-col justify-between transition-all hover:scale-[1.02] shadow-xl group"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-display border font-bold uppercase shrink-0 ${getCategoryColor(ev.category)}`}>
                      {ev.category}
                    </span>
                    <span className="font-display text-xs text-yellow-300 font-bold leading-snug">
                      {ev.prizePool}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-black text-white group-hover:text-pink-300 transition-colors tracking-wide">
                    {ev.title}
                  </h3>
                  
                  <p className="font-body text-xs text-yellow-300/90 font-bold uppercase mt-1 tracking-wider line-clamp-1">
                    {ev.tagline}
                  </p>

                  <p className="font-body text-sm sm:text-base text-slate-200 mt-3 line-clamp-3 leading-relaxed font-semibold">
                    {ev.shortDesc}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-purple-900/60 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-body font-semibold text-slate-300">
                    <MapPin size={14} className="text-cyan-400 shrink-0" />
                    <span className="truncate max-w-35">{ev.venue || 'Campus Arena'}</span>
                  </div>

                  <button
                    onClick={() => {
                      soundEngine.playBlip();
                      onSelectEvent(ev);
                    }}
                    className="pixel-btn pixel-btn-pink text-xs px-4 py-2 flex items-center gap-1.5"
                  >
                    <span>VIEW</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <div className="py-16 px-4 text-center flex flex-col items-center justify-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-purple-950/80 border-2 border-purple-500/50 flex items-center justify-center text-2xl shadow-lg">
                👾
              </div>
              <h4 className="font-display text-base sm:text-lg font-black text-yellow-400 uppercase tracking-wider">
                NO COMPETITIONS FOUND
              </h4>
              <p className="font-body text-xs sm:text-sm text-slate-300 max-w-sm">
                No events matched &ldquo;{searchQuery}&rdquo;. Try another keyword or switch category to &ldquo;ALL EVENTS&rdquo;.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="mt-2 px-4 py-1.5 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-purple-500/60 text-purple-200 text-xs font-display font-bold uppercase transition-all cursor-pointer"
              >
                CLEAR FILTERS
              </button>
            </div>
          )}
        </div>
        </>
        )}

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-purple-900/60 bg-[#100722] flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-sm font-body font-semibold text-slate-300">
            Showing <strong className="text-yellow-400 font-display">{filteredEvents.length}</strong> of <strong className="text-yellow-400 font-display">{eventsData.length}</strong> Events &amp; Experiences
          </span>
          <button
            onClick={() => {
              soundEngine.playBlip();
              onClose();
            }}
            className="pixel-btn pixel-btn-dark text-xs px-6 py-2.5"
          >
            BACK TO WORLD
          </button>
        </div>
      </div>
    </div>
  );
}
