interface PageMeta {
  title: string;
  description: string;
  heading?: string;
  intro?: string;
}

export const pagesConfig = {
  home: {
    title: 'Home',
    description:
      'Engineering leadership, technical systems, and practical lessons from building with AI agents.',
  },

  projects: {
    title: 'Projects',
    description:
      'Case studies spanning AI orchestration, durable memory, personal data integration, smart-glasses interfaces, and self-hosted infrastructure.',
    heading: 'Projects',
    intro:
      'Selected systems I have designed and built while working through architecture, product intent, operational constraints, and the evidence needed to know when a capability is actually complete.',
  },

  decisions: {
    title: 'Decisions',
    description:
      'Technical and operating decisions, including the alternatives considered and the reasoning behind the final approach.',
    heading: 'Decisions',
    intro:
      'A small record of decisions that materially changed a system or the way the work was done. The interesting part is rarely the choice alone; it is the context, trade-offs, and what happened afterward.',
  },

  journey: {
    title: 'Journey',
    description:
      'Selected moments that shaped my approach to engineering leadership and technical systems.',
    heading: 'Journey',
    intro:
      'A selective timeline of technical growth, leadership lessons, and the points where my operating model changed.',
  },

  writing: {
    title: 'Writing',
    description:
      'Writing about engineering leadership, AI-assisted software development, architecture, and evidence-based delivery.',
    heading: 'Writing',
    intro:
      'Lessons from building real systems and examining where technical work, organizational process, and confident narratives can quietly diverge from reality.',
  },

  speaking: {
    title: 'Speaking',
    description: 'Talks and presentations.',
    heading: 'Speaking',
    intro: 'Talks and presentations will appear here when there is something worth publishing.',
  },

  uses: {
    title: 'Uses',
    description: 'Tools and systems I use for technical work.',
    heading: 'Uses',
    intro: 'A practical list of tools and systems I use, with an emphasis on why they earned a place in the workflow.',
  },

  contact: {
    title: 'Contact',
    description: 'Contact Daniel Nguyen.',
    heading: 'Get in touch',
  },
} as const;

export type PagesConfig = typeof pagesConfig;
export type PageConfig = PageMeta;
