import React, { useState, useEffect } from 'react';
import { X, Info, HelpCircle, Users, Calendar, MapPin, Mail, Phone } from 'lucide-react';
import { festivalAbout } from '../../data/statistics';
import { contactPersons } from '../../data/contacts';
import { eventsData } from '../../data/events';
import { soundEngine } from '../../game/systems/SoundEngine';

const FAQS = [
  {
    q: 'When and where is REVERIE 2K27 happening?',
    a: 'REVERIE 2K27 is scheduled for Feb 18–21, 2027 (4 days, Thursday–Sunday) at the IIIT Kota Permanent Campus, Ranpur, Kota, Rajasthan 325003.'
  },
  {
    q: 'How do I register for events?',
    a: 'Registrations are currently marked "Registration Opening Soon". Official registration links will be published on each event card once live.'
  },
  {
    q: 'How many competitions and activities are featured?',
    a: `The current directory lists ${eventsData.length} events across Flagship, Technical, and Cultural categories.`
  },
  {
    q: 'Who can I contact for queries or sponsorships?',
    a: 'Email techknow@iiitkota.ac.in or reach out to the student coordinators listed in the Contact (Box Office) section.'
  },
  {
    q: 'What about accommodation and travel from Kota Junction?',
    a: '[Pending Confirmation] Accommodation and campus transit details will be updated here once finalized by the organizing committee.'
  }
];

export function AboutFaqModal({ initialTab = 'about', onClose, onNavigate }) {
  const [tab, setTab] = useState(initialTab || 'about');

  useEffect(() => {
    if (initialTab) setTab(initialTab);
  }, [initialTab]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-lg"
      role="dialog"
      aria-modal="true"
      aria-label="About, FAQ and Team"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] max-h-[90dvh] flex flex-col bg-[#080514] border-2 border-purple-500 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-6 border-b border-purple-900/60 bg-[#120826]">
          <div className="flex items-center gap-2 flex-wrap">
            {[
              { id: 'about', label: 'About', icon: Info },
              { id: 'faq', label: 'FAQ', icon: HelpCircle },
              { id: 'team', label: 'Team', icon: Users }
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playBlip();
                    setTab(t.id);
                    onNavigate?.(`/${t.id}`);
                  }}
                  className={`px-3.5 py-2 min-h-[40px] rounded-xl font-display text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition cursor-pointer ${
                    tab === t.id
                      ? 'bg-purple-600 text-white border border-purple-300'
                      : 'bg-black/40 text-slate-300 border border-purple-800/60 hover:text-white'
                  }`}
                >
                  <Icon size={14} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playBlip();
              onClose();
            }}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-900 text-slate-200 hover:text-white border border-slate-700 transition font-display text-xs font-bold cursor-pointer flex items-center gap-1.5"
            aria-label="Close"
          >
            <X size={16} />
            <span>Close</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 select-text">
          {tab === 'about' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-black text-yellow-300 uppercase">
                  {festivalAbout.name} — {festivalAbout.subtitle}
                </h2>
                <div className="mt-2 flex flex-wrap gap-3 text-xs sm:text-sm font-body text-cyan-300 font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={15} /> Feb 18–21, 2027 (4 Days)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={15} /> IIIT Kota Permanent Campus, Ranpur
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#120826] border border-purple-800/70 space-y-3">
                <h3 className="font-display text-sm font-black text-pink-300 uppercase">About the Festival</h3>
                <p className="font-body text-sm sm:text-base text-slate-200 leading-relaxed">
                  {festivalAbout.festDescription}
                </p>
                <p className="font-body text-xs text-amber-300/90">
                  [Note: Additional 2K27 theme & highlights copy pending organizer confirmation.]
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#120826] border border-purple-800/70 space-y-2">
                <h3 className="font-display text-sm font-black text-cyan-300 uppercase">{festivalAbout.institute}</h3>
                <p className="font-body text-sm sm:text-base text-slate-200 leading-relaxed">
                  {festivalAbout.instituteDescription}
                </p>
              </div>
            </div>
          )}

          {tab === 'faq' && (
            <div className="space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-black text-cyan-300 uppercase">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {FAQS.map((item, idx) => (
                  <div key={idx} className="p-4 sm:p-5 rounded-2xl bg-[#120826] border border-purple-800/70 space-y-1.5">
                    <h3 className="font-display text-sm sm:text-base font-black text-yellow-300">{item.q}</h3>
                    <p className="font-body text-sm sm:text-base text-slate-200 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'team' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-black text-yellow-300 uppercase">
                  Organizing Team &amp; Secretariat
                </h2>
                <p className="font-body text-sm text-slate-300 mt-1">
                  Organized by TechKnow Council &amp; Student Body, IIIT Kota. Full committee roster pending confirmation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contactPersons.map((p) => (
                  <div key={p.name} className="p-4 rounded-2xl bg-[#120826] border border-purple-800/70 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-display text-base font-black text-white">{p.name}</div>
                      <div className="font-body text-sm text-purple-200">{p.role}</div>
                    </div>
                    <a
                      href={`tel:${p.phone.replace(/\s+/g, '')}`}
                      className="px-3 py-2 min-h-[40px] rounded-xl bg-emerald-950 border border-emerald-500/60 text-emerald-200 hover:text-white font-display text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Phone size={13} />
                      <span>{p.phone}</span>
                    </a>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-[#120826] border border-dashed border-amber-500/50 text-sm font-body text-amber-200">
                [Placeholder: Additional fest conveners, cultural leads, and technical leads will be listed here once confirmed.]
              </div>

              <div>
                <a
                  href="mailto:techknow@iiitkota.ac.in"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-display text-xs font-bold uppercase"
                >
                  <Mail size={15} />
                  <span>Email Secretariat (techknow@iiitkota.ac.in)</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
