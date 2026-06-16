import type { BuzzwordCategory, ExampleTranslation, Persona } from './types';

export const LINKEDIN_BLUE = '#0077B5';
export const LINKEDIN_DARK_BLUE = '#004182';
export const LINKEDIN_BG = '#F3F2EF';

export const CRINGE_LABELS = {
  low: { max: 20, label: 'Refreshingly Human', color: '#44B35C' },
  mild: { max: 40, label: 'Mildly Corporate', color: '#8BC34A' },
  peak: { max: 60, label: 'Peak Middle Manager', color: '#FFC107' },
  chief: { max: 80, label: 'Chief Synergy Officer', color: '#E16745' },
  ceo: { max: 100, label: 'CEO of Buzzwords', color: '#CC1016' },
} as const;

export const PERSONAS: Persona[] = [
  {
    id: 'startup-bro',
    name: 'Startup Bro',
    emoji: '🚀',
    description: 'Founder-speak, hustle culture',
  },
  {
    id: 'corporate-vp',
    name: 'Corporate VP',
    emoji: '🏢',
    description: 'Formal, strategic jargon',
  },
  {
    id: 'hustle-guru',
    name: 'Hustle Guru',
    emoji: '💪',
    description: 'Gary Vee energy, ALL CAPS',
  },
  {
    id: 'connector',
    name: 'The Connector',
    emoji: '🤝',
    description: 'Networking obsessed',
  },
  {
    id: 'humble-bragger',
    name: 'Humble Bragger',
    emoji: '🙏',
    description: 'Fake modesty',
  },
  {
    id: 'agree-guy',
    name: 'The "Agree?" Guy',
    emoji: '❓',
    description: 'Ends everything with "Agree?"',
  },
];

export const BUZZWORD_CATEGORIES: Record<string, BuzzwordCategory> = {
  humbled: 'humble-brag',
  honored: 'humble-brag',
  grateful: 'humble-brag',
  blessed: 'humble-brag',
  passionate: 'empty-modifier',
  driven: 'empty-modifier',
  thrilled: 'empty-modifier',
  excited: 'empty-modifier',
  synergy: 'corporate-jargon',
  leverage: 'corporate-jargon',
  ecosystem: 'corporate-jargon',
  stakeholder: 'corporate-jargon',
  paradigm: 'corporate-jargon',
  bandwidth: 'corporate-jargon',
  spearheaded: 'fake-action',
  championed: 'fake-action',
  evangelized: 'fake-action',
  disrupted: 'fake-action',
  'new chapter': 'linkedin-cliche',
  'exciting news': 'linkedin-cliche',
  'agree?': 'linkedin-cliche',
  'open to work': 'linkedin-cliche',
};

export const CATEGORY_STYLES: Record<BuzzwordCategory, { emoji: string; bg: string; text: string }> = {
  'humble-brag': { emoji: '🔵', bg: 'bg-blue-100', text: 'text-blue-800' },
  'empty-modifier': { emoji: '🟡', bg: 'bg-yellow-100', text: 'text-yellow-800' },
  'corporate-jargon': { emoji: '🔴', bg: 'bg-red-100', text: 'text-red-800' },
  'fake-action': { emoji: '🟢', bg: 'bg-green-100', text: 'text-green-800' },
  'linkedin-cliche': { emoji: '🟣', bg: 'bg-purple-100', text: 'text-purple-800' },
};

export const LOADING_MESSAGES = [
  'Synergizing your content...',
  'Leveraging AI to maximize buzzword density...',
  'Aligning cross-functional linguistic assets...',
  'Disrupting your sentence structure...',
  'Evangelizing your narrative...',
  'Circle-backing on your input...',
  'Moving the needle on corporate speak...',
  'Deep-diving into your authenticity gap...',
];

export const MUNDANE_PRESETS = [
  'I ate lunch',
  'I went for a walk',
  'I read a book',
  'I got stuck in traffic',
  'I watched Netflix all day',
];

export const EXAMPLE_TRANSLATIONS: ExampleTranslation[] = [
  {
    real: 'I got fired',
    linkedin: "I'm excited to announce I'm exploring new opportunities",
  },
  {
    real: "I have no idea what I'm doing",
    linkedin: "I'm a self-taught professional navigating ambiguity with a growth mindset",
  },
  {
    real: 'I copy-pasted from Stack Overflow',
    linkedin: 'I leveraged open-source community knowledge to accelerate delivery',
  },
  {
    real: 'My startup failed',
    linkedin: "After an incredible journey of learnings, I'm pivoting to my next chapter",
  },
  {
    real: 'I mass-applied to 200 jobs',
    linkedin: "I'm strategically networking across industries to find mission-aligned opportunities",
  },
  {
    real: 'I took a nap at work',
    linkedin: 'I prioritized mental wellness and practiced mindful recovery during peak hours',
  },
  {
    real: 'I argued with my coworker',
    linkedin: 'I engaged in a robust dialogue to challenge assumptions and drive alignment',
  },
  {
    real: 'I scrolled LinkedIn for 3 hours',
    linkedin: 'I invested time in professional development and industry research',
  },
  {
    real: 'I ate lunch alone',
    linkedin: 'I carved out intentional space for strategic thinking and self-reflection',
  },
  {
    real: 'My code broke production',
    linkedin: 'I identified a critical learning opportunity in our deployment pipeline',
  },
];

export const ERROR_MESSAGES = [
  "We're experiencing a temporary disruption in our content optimization pipeline",
  'Our AI is currently exploring new opportunities (it crashed)',
  "We're leveraging this downtime for strategic reflection (server error)",
  'Even AI needs a coffee break ☕',
  'Looks like your synergy is offline. Check your connection.',
];

export const MAX_INPUT_LENGTH = 5000;
export const DEBOUNCE_MS = 1500;
