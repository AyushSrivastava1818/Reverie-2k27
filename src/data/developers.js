/**
 * Editable Developers Squad Data
 * -------------------------------------------------------------------------
 * Update any developer's details in this single array:
 * - name:        Full display name (uppercase yellow pixel typography)
 * - role:        Sample role badge text (replace once roles are finalized)
 * - bio:         Short biography shown on the back side of the card
 * - avatar:      Image path/URL (e.g. '/assets/devs/ayush.jpg'), or null
 *                for the temporary stylized portrait placeholder
 * - avatarTheme: Background lighting preset for the placeholder portrait
 *                ('warm' | 'amber' | 'cool' | 'indigo')
 * - techStack:   Array of tech icon ids (clean colorful SVG icons)
 *                Supported: 'html' | 'css' | 'react' | 'tailwind' | 'js' | 'ts'
 *                           'node' | 'mongo' | 'postgres' | 'python' | 'figma' | 'git'
 * - github:      Full GitHub profile URL, or null for placeholder state
 * - githubText:  Placeholder display label on card back when github is null
 * - linkedin:    Full LinkedIn profile URL, or null for placeholder state
 * - linkedinText:Placeholder display label on card back when linkedin is null
 */
export const developersData = [
  {
    id: 'ayush-srivastava',
    name: 'Ayush Srivastava',
    role: 'FRONTEND',
    bio: 'Placeholder bio — builds fast, responsive interfaces and smooth pixel interactions across the festival web experience.',
    avatar: null,
    avatarTheme: 'warm',
    techStack: ['html', 'css', 'react', 'tailwind'],
    github: null,
    githubText: 'github.com/pending',
    linkedin: null,
    linkedinText: 'linkedin.com/in/pending'
  },
  {
    id: 'parth-garg',
    name: 'Parth Garg',
    role: 'UI UX',
    bio: 'Placeholder bio — crafts retro arcade aesthetics, interactive layouts, and crisp visual systems for the fest.',
    avatar: null,
    avatarTheme: 'amber',
    techStack: ['figma', 'html', 'css', 'react'],
    github: null,
    githubText: 'github.com/pending',
    linkedin: null,
    linkedinText: 'linkedin.com/in/pending'
  },
  {
    id: 'utkarsh-kannaujiya',
    name: 'Utkarsh Kannaujiya',
    role: 'BACKEND',
    bio: 'Placeholder bio — maintains the systems that keep the festival running smoothly: APIs, data, and performance tuning.',
    avatar: null,
    avatarTheme: 'cool',
    techStack: ['js', 'mongo', 'postgres', 'python'],
    github: null,
    githubText: 'github.com/pending',
    linkedin: null,
    linkedinText: 'linkedin.com/in/pending'
  },
  {
    id: 'jahnavi-gupta',
    name: 'Jahnavi Gupta',
    role: 'FULL STACK',
    bio: 'Placeholder bio — connects frontend polish with reliable architecture across routes, modals, and mobile screens.',
    avatar: null,
    avatarTheme: 'indigo',
    techStack: ['react', 'js', 'mongo', 'ts'],
    github: null,
    githubText: 'github.com/pending',
    linkedin: null,
    linkedinText: 'linkedin.com/in/pending'
  }
];
