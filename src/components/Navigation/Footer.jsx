import React from 'react';
import { Mail, FileDown, ExternalLink, MapPin, Calendar } from 'lucide-react';
import { socialLinks, landingContacts, FESTIVAL_EMAIL } from '../../data/contacts';

export function Footer({ onNavigate }) {
  return (
    <footer className="relative z-30 w-full bg-[#090416] border-t-2 border-purple-500/40 px-4 sm:px-8 py-8 text-slate-200 select-text">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Column 1: Fest Identity */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/branding/reverie_logo.png"
              alt="REVERIE 2K27"
              className="h-6 w-auto object-contain"
            />
            <span className="font-display text-sm font-black text-yellow-400 tracking-wider">2K27</span>
          </div>
          <p className="font-body text-sm text-slate-300 leading-relaxed">
            Annual Techno-Cultural Fest of Indian Institute of Information Technology (IIIT) Kota.
          </p>
          <div className="flex items-center gap-2 text-xs font-display font-bold text-cyan-300 uppercase">
            <Calendar size={14} />
            <span>Feb 18–21, 2027 (4 Days)</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-body text-slate-300">
            <MapPin size={14} className="text-pink-400 shrink-0" />
            <span>IIIT Kota Permanent Campus, Ranpur, Kota, Rajasthan 325003</span>
          </div>
        </div>

        {/* Column 2: Quick Links & Brochure */}
        <div className="space-y-2.5">
          <h3 className="font-display text-xs font-black text-yellow-300 uppercase tracking-wider">
            Quick Navigation
          </h3>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-1.5 text-sm font-body">
            {[
              { label: 'Events', path: '/events' },
              { label: 'Schedule', path: '/schedule' },
              { label: 'Sponsors', path: '/sponsors' },
              { label: 'Gallery', path: '/gallery' },
              { label: 'About & FAQ', path: '/about' },
              { label: 'Team', path: '/team' },
              { label: 'Developers', path: '/developers' },
              { label: 'Contact', path: '/contact' },
              { label: 'Pixelverse Map', path: '/map' }
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => onNavigate?.(item.path)}
                className="text-left py-1 text-slate-300 hover:text-yellow-300 transition cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="pt-1">
            <a
              href="https://drive.google.com/file/d/1GeX1LY5xDUFX55ds_yCCYIsL3sjnL4Dd/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-10 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-500/60 text-purple-100 font-display text-xs font-bold uppercase tracking-wider transition cursor-pointer"
            >
              <FileDown size={14} className="text-yellow-400" />
              <span>Fest Brochure (PDF)</span>
            </a>
          </div>
        </div>

        {/* Column 3: Official Contact & Organizing Body Socials */}
        <div className="space-y-2.5">
          <h3 className="font-display text-xs font-black text-cyan-300 uppercase tracking-wider">
            Contact &amp; Organizing Body
          </h3>
          <a
            href={`mailto:${FESTIVAL_EMAIL}`}
            className="inline-flex items-center gap-2 text-sm font-body font-semibold text-yellow-300 hover:text-yellow-200 underline underline-offset-4"
          >
            <Mail size={15} />
            <span>{FESTIVAL_EMAIL}</span>
          </a>
          <div className="space-y-1.5 pt-1">
            {landingContacts.map((c) => (
              <div key={c.email} className="text-xs font-body text-slate-200 leading-snug">
                <span className="font-display font-bold text-white">{c.name}</span>
                <span className="text-slate-400"> • </span>
                <a href={`tel:${c.phone.replace(/\s+/g, '')}`} className="text-emerald-300 hover:underline">
                  {c.phone}
                </a>
                <span className="text-slate-400"> • </span>
                <a href={`mailto:${c.email}`} className="text-cyan-300 hover:underline break-all">
                  {c.email}
                </a>
              </div>
            ))}
          </div>
          <p className="text-xs font-body text-slate-400">
            Social channels below belong to TechKnow Council (Organizing Body):
          </p>
          <div className="flex flex-wrap gap-2">
            {socialLinks.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#140a2c] border border-purple-800/70 hover:border-cyan-400 text-xs font-body text-slate-200 hover:text-white transition"
              >
                <span>{s.platform}</span>
                <ExternalLink size={11} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-6 pt-4 border-t border-purple-900/50 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-body text-slate-400">
        <span>© 2027 REVERIE — IIIT Kota. Organized by TechKnow Council &amp; Student Body.</span>
        <span>All event details subject to official confirmation.</span>
      </div>
    </footer>
  );
}
