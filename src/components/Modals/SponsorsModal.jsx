import React, { useState } from 'react';
import { SponsorGalaxy } from '../Arcade/SponsorGalaxy';
import { soundEngine } from '../../game/systems/SoundEngine';
import { whySponsorUs, pastSponsors } from '../../data/sponsors';
import { sponsorshipPerksData } from '../../data/sponsorshipPerks';
import { FileText, Rocket, ExternalLink, Check, Minus, Mail } from 'lucide-react';

export function SponsorsModal({ onClose, initialTab = 'directory' }) {
  const [viewMode, setViewMode] = useState(initialTab === 'game' ? 'galaxy' : 'perks');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/95 select-none animate-in fade-in duration-200">
      <div className="relative w-full max-w-6xl h-[94vh] max-h-[94dvh] flex flex-col bg-[#07050e] border-2 sm:border-4 border-[#2b2738] rounded-2xl sm:rounded-3xl shadow-[0_0_80px_rgba(168,85,247,0.45)] overflow-hidden">
        {/* TOP BAR: DIRECTORY DEFAULT + OPTIONAL GAME */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-3 sm:px-6 py-3 bg-[#090514] border-b-2 border-purple-500/50 shadow-md">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => {
                soundEngine.playBlip();
                setViewMode('perks');
              }}
              className={`flex items-center gap-1.5 px-3 py-2 min-h-10 rounded-lg font-display text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                viewMode === 'perks'
                  ? 'bg-purple-600 text-white border border-purple-400 shadow-[0_0_12px_#a855f7]'
                  : 'bg-black/40 text-gray-300 border border-gray-800 hover:text-white'
              }`}
            >
              <FileText size={14} />
              <span>Partners & Tiers</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playBlip();
                setViewMode('galaxy');
              }}
              className={`flex items-center gap-1.5 px-3 py-2 min-h-10 rounded-lg font-display text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                viewMode === 'galaxy'
                  ? 'bg-purple-600 text-white border border-purple-400 shadow-[0_0_12px_#a855f7]'
                  : 'bg-black/40 text-gray-300 border border-gray-800 hover:text-white'
              }`}
            >
              <Rocket size={14} className="text-cyan-400" />
              <span>Play Sponsor Arcade</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playBlip();
              onClose();
            }}
            className="min-h-10 px-3 py-1.5 rounded-xl bg-red-950/70 border border-red-500 text-red-200 hover:bg-red-900 hover:text-white transition font-display font-bold text-xs cursor-pointer"
            aria-label="Close Sponsors"
          >
            ✕ CLOSE
          </button>
        </div>

        {/* MAIN BODY */}
        <div className="flex-1 min-h-0 overflow-hidden">
          {viewMode === 'galaxy' ? (
            <SponsorGalaxy
              onClose={onClose}
              onSkipToDirectory={() => setViewMode('perks')}
              onAdvanceStage={() => setViewMode('perks')}
            />
          ) : (
            <div className="w-full h-full p-4 sm:p-8 overflow-y-auto overscroll-contain bg-linear-to-b from-[#090516] to-[#04020a] text-white space-y-8">
              {/* Header */}
              <div className="text-center space-y-2">
                <h2 className="font-display text-xl sm:text-3xl text-yellow-400 font-black uppercase tracking-wider">
                  Partner With REVERIE 2K27
                </h2>
                <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto font-body font-medium">
                  Connect your brand with engineering students, creators, and performers at IIIT Kota (Feb 18–21, 2027).
                </p>
                <div className="pt-2">
                  <a
                    href="mailto:iiitkotareverie@gmail.com?subject=Sponsorship%20Inquiry%20REVERIE%202K27"
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-11 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-display text-xs font-black uppercase tracking-wider shadow-[0_0_15px_rgba(250,204,21,0.4)] transition"
                  >
                    <Mail size={15} />
                    <span>Request Prospectus (iiitkotareverie@gmail.com)</span>
                  </a>
                </div>
              </div>

              {/* WHY SPONSOR US */}
              <section aria-labelledby="why-sponsor-heading">
                <h3 id="why-sponsor-heading" className="font-display text-sm sm:text-base text-cyan-300 font-black uppercase tracking-wider mb-3">
                  Why Partner With Us
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {whySponsorUs.map((pillar, idx) => (
                    <div key={idx} className="p-4 sm:p-5 bg-purple-950/40 border border-purple-800/60 rounded-2xl">
                      <div className="text-xs font-display font-black text-cyan-300 uppercase mb-2">{pillar.title}</div>
                      <p className="text-sm text-slate-200 leading-relaxed font-body">{pillar.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* SPONSORSHIP PERKS MATRIX */}
              <section aria-labelledby="perks-matrix-heading">
                <h3 id="perks-matrix-heading" className="font-display text-sm sm:text-base text-yellow-300 font-black uppercase tracking-wider mb-3">
                  Sponsorship Tiers & Perks
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-purple-800/70 bg-[#120a2e]">
                  <table className="w-full text-left border-collapse min-w-140">
                    <thead>
                      <tr className="border-b border-purple-800/80 bg-[#1b1042]">
                        <th className="p-3.5 font-display text-xs font-black text-purple-200 uppercase">Deliverable</th>
                        {sponsorshipPerksData.columns.map((col) => (
                          <th key={col} className="p-3.5 font-display text-xs font-black text-yellow-300 uppercase text-center">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sponsorshipPerksData.rows.map((row) => (
                        <tr key={row.perk} className="border-b border-purple-900/50 last:border-b-0">
                          <td className="p-3.5 font-body text-sm text-slate-100 font-semibold">{row.perk}</td>
                          {sponsorshipPerksData.columns.map((col) => {
                            const included = Boolean(row.perks?.[col]);
                            return (
                              <td key={col} className="p-3.5 text-center">
                                {included ? (
                                  <Check size={16} className="inline text-emerald-400" aria-label="Included" />
                                ) : (
                                  <Minus size={16} className="inline text-slate-600" aria-label="Not included" />
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* PAST PARTNERS DIRECTORY */}
              <section aria-labelledby="past-partners-heading">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 id="past-partners-heading" className="font-display text-sm sm:text-base text-pink-300 font-black uppercase tracking-wider">
                    Past Partners
                  </h3>
                  <span className="text-xs font-body text-slate-300">
                    2K27 partner roster will be updated as confirmations finalize.
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {pastSponsors.map((sp) => (
                    <a
                      key={sp.name}
                      href={sp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-[#120a2e] border border-purple-800/70 hover:border-cyan-400 rounded-2xl flex items-start gap-3.5 transition group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-white/95 p-1.5 flex items-center justify-center shrink-0">
                        <img src={sp.logo} alt={sp.name} className="max-w-full max-h-full object-contain" loading="lazy" decoding="async" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-black text-white group-hover:text-cyan-300 truncate">
                            {sp.name}
                          </span>
                          <ExternalLink size={14} className="text-slate-400 shrink-0" />
                        </div>
                        <div className="text-xs font-display font-bold text-amber-300 uppercase mt-0.5">
                          Past Partner • {sp.tier}
                        </div>
                        <p className="text-xs font-body text-slate-300 mt-1 line-clamp-2">{sp.description}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
