const getEnv = (key: string, fallback: string = ''): string => {
  return import.meta.env[key] ?? fallback;
};

export const siteConfig = {
  url: getEnv('SITE_URL', 'https://danielnguyen.github.io'),
  language: getEnv('SITE_LANGUAGE', 'en'),
  title: getEnv(
    'SITE_TITLE',
    'Daniel Nguyen — Engineering Leadership and Technical Systems'
  ),
  description: getEnv(
    'SITE_DESCRIPTION',
    'Software engineering leader writing about technical systems, AI-assisted development, architecture, and the operating models that keep complex work honest.'
  ),

  author: {
    name: getEnv('SITE_AUTHOR_NAME', 'Daniel Nguyen'),
    title: getEnv('SITE_AUTHOR_TITLE', 'Software Engineering Manager'),
    bio: getEnv(
      'SITE_AUTHOR_BIO',
      'Engineering leader who works through ambiguous, cross-functional problems while staying close to architecture, implementation, and operations.'
    ),
    email: getEnv('SITE_AUTHOR_EMAIL', 'daniel.nguyenhuu@gmail.com'),
    location: getEnv('SITE_AUTHOR_LOCATION', 'Markham, Ontario, Canada'),
  },

  social: {
    github: getEnv('SOCIAL_GITHUB', 'https://github.com/danielnguyen'),
    linkedin: getEnv('SOCIAL_LINKEDIN', ''),
    twitter: getEnv('SOCIAL_TWITTER', ''),
    mastodon: getEnv('SOCIAL_MASTODON', ''),
    bluesky: getEnv('SOCIAL_BLUESKY', ''),
  },

  nav: [
    { label: 'Projects', href: '/projects' },
    { label: 'Decisions', href: '/decisions' },
    { label: 'Writing', href: '/writing' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
export type SocialLinks = typeof siteConfig.social;
export type NavItem = typeof siteConfig.nav[number];
