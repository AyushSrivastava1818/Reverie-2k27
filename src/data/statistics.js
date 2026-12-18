import { eventsData } from './events';

export const festivalStats = [
  { id: 'footfall', label: 'Footfall', value: '6K+', icon: 'Users', description: 'Students and tech enthusiasts gathered on campus (past edition)' },
  { id: 'colleges', label: 'Colleges Reached', value: '20+', icon: 'GraduationCap', description: 'Institutions across the region participating (past edition)' },
  { id: 'workshops', label: 'Workshops', value: '10+', icon: 'Cpu', description: 'Hands-on technical & creative masterclasses' },
  { id: 'prizepool', label: 'Prize Pool', value: 'TBA', icon: 'Trophy', description: 'Official 2K27 prize pool details to be announced' },
  { id: 'followers', label: 'Followers', value: '1.5K+', icon: 'Heart', description: 'Engaged social community across channels' },
  { id: 'hits', label: 'Website Hits', value: '250K+', icon: 'Activity', description: 'Online impressions and portal traffic' },
  { id: 'competitions', label: 'Competitions', value: String(eventsData.length), icon: 'Gamepad2', description: 'Coding, gaming, robotics and cultural contests in directory' }
];

export const festivalAbout = {
  name: 'REVERIE 2K27',
  tagline: 'ENTER THE WORLD. EXPLORE THE FEST. UNLOCK THE EXPERIENCE.',
  subtitle: 'THE PIXELVERSE',
  date: 'FEBRUARY 18–21, 2027',
  institute: 'INDIAN INSTITUTE OF INFORMATION TECHNOLOGY KOTA',
  instituteDescription: 'Indian Institute of Information Technology Kota (IIIT Kota) is an Institute of National Importance by an Act of Parliament (IIIT Act 2017), located at Ranpur near Kota, Rajasthan. Spread over 100+ acres, IIIT Kota is a joint venture of the Ministry of Education (MoE), Government of India and Government of Rajasthan with industry partners in Public-Private-Partnership (PPP) model.',
  festDescription: 'REVERIE, the annual techno-cultural fest of IIIT Kota, is a celebration of technology, creativity, and culture. The fest brings together innovative minds and performers through hackathons, robotics competitions, musical performances, dance battles, and gaming tournaments.'
};
