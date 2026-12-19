import React from 'react';
import { X, Phone, Mail, Globe, ExternalLink, ShieldCheck, MapPin, Train } from 'lucide-react';
import { contactPersons, socialLinks, FESTIVAL_EMAIL } from '../../data/contacts';
import { soundEngine } from '../../game/systems/SoundEngine';

export function ContactsModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/90 backdrop-blur-lg"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Box Office"
    >
      <div className="relative w-full max-w-4xl max-h-[92vh] max-h-[92dvh] flex flex-col bg-[#080514] border-2 border-pink-500 rounded-2xl shadow-2xl shadow-pink-500/25 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-purple-900/60 bg-[#120826]">
          <div className="flex items-center gap-3">
            <Phone size={24} className="text-pink-400 shrink-0" />
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-black text-pink-300 uppercase">
                Contact &amp; Box Office
              </h2>
              <p className="font-body text-xs sm:text-sm text-purple-200 mt-0.5 font-semibold tracking-wider uppercase">
                Festival Secretariat &amp; Student Coordinators • IIIT Kota
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playBlip();
              onClose();
            }}
            className="min-w-11 min-h-11 flex items-center justify-center rounded-xl bg-slate-900 hover:bg-rose-900 text-slate-200 hover:text-white transition-colors cursor-pointer"
            aria-label="Close contacts"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-7 space-y-6 select-text">
          {/* Official Email */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#120826] border border-yellow-500/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="font-display text-xs font-black text-yellow-300 uppercase tracking-wider">
                Official Secretariat Email
              </div>
              <div className="font-body text-sm text-slate-200 mt-0.5">
                For general queries, sponsorships, and institutional invitations
              </div>
            </div>
            <a
              href={`mailto:${FESTIVAL_EMAIL}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-11 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-display text-xs font-black uppercase tracking-wider shrink-0"
            >
              <Mail size={15} />
              <span>{FESTIVAL_EMAIL}</span>
            </a>
          </div>

          {/* Student Coordinators */}
          <div className="space-y-3">
            <h3 className="font-display text-sm sm:text-base text-yellow-300 uppercase font-black">
              Student Coordinators
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactPersons.map((person) => (
                <div
                  key={person.name}
                  className="p-4 bg-[#120826] border border-purple-800/70 hover:border-pink-500 rounded-2xl flex flex-wrap items-center justify-between gap-3 transition-all"
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-display text-base font-black text-white">{person.name}</h4>
                      <span className="font-display text-[11px] px-2 py-0.5 rounded bg-purple-950 text-purple-200 border border-purple-700/60 font-bold">
                        {person.badge}
                      </span>
                    </div>
                    <p className="font-body text-sm text-slate-300 mt-0.5 font-semibold">{person.role}</p>
                  </div>

                  <a
                    href={`tel:${person.phone.replace(/\s+/g, '')}`}
                    onClick={() => soundEngine.playBlip()}
                    className="font-display text-xs px-3.5 py-2 min-h-10 rounded-xl bg-emerald-950 text-emerald-200 border border-emerald-500/60 hover:bg-emerald-800 hover:text-white transition-all flex items-center gap-2 font-bold"
                  >
                    <Phone size={14} />
                    <span>{person.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Socials & Portals */}
          <div className="space-y-3">
            <div>
              <h3 className="font-display text-sm sm:text-base text-cyan-300 uppercase font-black">
                TechKnow Council (Organizing Body)
              </h3>
              <p className="font-body text-xs text-slate-300 mt-0.5">
                Official organizing body channels for REVERIE 2K27 updates
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playBlip()}
                  className="p-4 bg-[#120826] border border-purple-800/70 hover:border-cyan-400 rounded-2xl flex items-center justify-between text-slate-200 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 bg-purple-950/80 rounded-xl border border-purple-800 shrink-0">
                      <Globe size={18} className="text-cyan-400" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold text-white group-hover:text-cyan-300 truncate">
                        {link.platform}
                      </div>
                      <div className="font-body text-xs sm:text-sm text-purple-200 font-semibold truncate">
                        {link.handle}
                      </div>
                    </div>
                  </div>
                  <ExternalLink size={16} className="text-slate-400 group-hover:text-cyan-400 shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Venue, Map & How to Reach */}
          <div className="p-5 rounded-2xl bg-[#120826] border border-purple-800/70 text-slate-200 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-display text-sm sm:text-base font-black text-white flex items-center gap-2">
                  <ShieldCheck size={18} className="text-pink-400 shrink-0" />
                  <span>Indian Institute of Information Technology Kota</span>
                </div>
                <p className="font-body text-sm text-slate-300 mt-1">
                  Permanent Campus, Ranpur near Kota, Rajasthan — 325003
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=IIIT+Kota+Permanent+Campus+Ranpur+Rajasthan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 min-h-10 rounded-xl bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/60 text-cyan-200 font-display text-xs font-bold uppercase shrink-0"
              >
                <MapPin size={14} />
                <span>Open in Maps</span>
              </a>
            </div>
            <div className="pt-2 border-t border-purple-900/50 flex items-start gap-2 text-xs sm:text-sm font-body text-amber-200/90">
              <Train size={16} className="text-amber-300 shrink-0 mt-0.5" />
              <span>
                IIIT Kota Permanent Campus is located on the Kota–Jhalawar highway (NH-52) in Ranpur. Contact iiitkotareverie@gmail.com for transit or accommodation queries.
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-purple-900/60 bg-[#100722] flex justify-end">
          <button
            type="button"
            onClick={() => {
              soundEngine.playBlip();
              onClose();
            }}
            className="pixel-btn pixel-btn-pink text-xs px-6 py-2.5 min-h-11"
          >
            Close Contacts
          </button>
        </div>
      </div>
    </div>
  );
}
