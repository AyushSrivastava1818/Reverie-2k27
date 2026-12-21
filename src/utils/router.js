import { eventsData } from '../data/events';

const DEFAULT_TITLE = 'REVERIE 2K27 — THE PIXELVERSE | IIIT Kota (Feb 18–21, 2027)';
const DEFAULT_DESC = 'REVERIE 2K27, the annual techno-cultural fest of IIIT Kota, happening Feb 18–21, 2027. Explore 18 competitions, live schedule, past partners, and arcade experiences.';

export function parseRoute(pathname = window.location.pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/index.html') return { type: 'home' };
  if (clean === '/play') return { type: 'play' };
  if (clean === '/events') return { type: 'events' };
  if (clean.startsWith('/events/')) {
    const slug = decodeURIComponent(clean.slice('/events/'.length));
    const ev = eventsData.find((e) => e.id === slug);
    if (ev) return { type: 'event', event: ev, slug };
    return { type: 'not-found', path: clean };
  }
  if (clean === '/schedule') return { type: 'schedule' };
  if (clean === '/sponsors') return { type: 'sponsors' };
  if (clean === '/gallery') return { type: 'gallery' };
  if (clean === '/about') return { type: 'about', tab: 'about' };
  if (clean === '/faq') return { type: 'faq', tab: 'faq' };
  if (clean === '/team') return { type: 'team', tab: 'team' };
  if (clean === '/developers') return { type: 'developers' };
  if (clean === '/contact') return { type: 'contact' };
  if (clean === '/arcade') return { type: 'arcade' };
  if (clean === '/map') return { type: 'map' };
  if (clean === '/stats') return { type: 'stats' };
  if (clean === '/skins') return { type: 'skins' };
  return { type: 'not-found', path: clean };
}

export function navigateTo(path, { replace = false } = {}) {
  if (typeof window === 'undefined') return;
  const target = path.startsWith('/') ? path : `/${path}`;
  if (window.location.pathname !== target) {
    if (replace) {
      window.history.replaceState({}, '', target);
    } else {
      window.history.pushState({}, '', target);
    }
  }
}

export function updateDocumentMeta(route) {
  if (typeof document === 'undefined') return;
  let title = DEFAULT_TITLE;
  let desc = DEFAULT_DESC;

  switch (route?.type) {
    case 'events':
      title = 'Events Directory | REVERIE 2K27 — IIIT Kota';
      break;
    case 'event':
      title = `${route.event.title} | REVERIE 2K27 — IIIT Kota`;
      desc = route.event.shortDesc || DEFAULT_DESC;
      break;
    case 'schedule':
      title = 'Schedule (Feb 18–21, 2027) | REVERIE 2K27 — IIIT Kota';
      break;
    case 'sponsors':
      title = 'Partners & Sponsorships | REVERIE 2K27 — IIIT Kota';
      break;
    case 'gallery':
      title = 'Gallery (Glimpses) | REVERIE 2K27 — IIIT Kota';
      break;
    case 'about':
      title = 'About REVERIE 2K27 | IIIT Kota';
      break;
    case 'faq':
      title = 'FAQ | REVERIE 2K27 — IIIT Kota';
      break;
    case 'team':
      title = 'Team & Secretariat | REVERIE 2K27 — IIIT Kota';
      break;
    case 'developers':
      title = 'Meet the Dev Squad | REVERIE 2K27 — IIIT Kota';
      break;
    case 'contact':
      title = 'Contact (Box Office) | REVERIE 2K27 — IIIT Kota';
      break;
    case 'play':
      title = 'Play Pixelverse World | REVERIE 2K27 — IIIT Kota';
      break;
    case 'arcade':
      title = 'Arcade Universe | REVERIE 2K27 — IIIT Kota';
      break;
    case 'map':
      title = 'Pixelverse Map | REVERIE 2K27 — IIIT Kota';
      break;
    case 'stats':
      title = 'Stats & Progress | REVERIE 2K27 — IIIT Kota';
      break;
    case 'skins':
      title = 'Character Wardrobe | REVERIE 2K27 — IIIT Kota';
      break;
    case 'not-found':
      title = '404 — Page Not Found | REVERIE 2K27';
      break;
    default:
      break;
  }

  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', desc);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', desc);
  const twTitle = document.querySelector('meta[name="twitter:title"]');
  if (twTitle) twTitle.setAttribute('content', title);
  const twDesc = document.querySelector('meta[name="twitter:description"]');
  if (twDesc) twDesc.setAttribute('content', desc);
}
