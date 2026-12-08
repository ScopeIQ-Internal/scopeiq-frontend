import { Calculator, FileSignature, Lightbulb } from 'lucide-react';

import type { Belief, RoadmapItem, TeamMember } from '../types';

export const ABOUT_HERO = {
  eyebrow: 'About ScopeIQ',
  title: 'A small team building the tool we wanted on every client project.',
  lead: 'ScopeIQ is built by a small, focused team led by founder and software engineer Hamiz Muzaffer. We ship fast, talk to the people using it, and only claim what the product actually does.',
  primary: 'Talk to us',
  secondary: 'See the product',
} as const;

export const FOUNDER: TeamMember & { quote: string } = {
  name: 'Hamiz Muzaffer',
  initials: 'HM',
  role: 'Founder & Software Engineer',
  focus: 'Leads the product and builds the platform end to end: the web app, the backend and the AI services.',
  quote: 'Every project I have seen go sideways had the same cause: nobody could point to what was agreed, or say what a change would cost. ScopeIQ exists to make that impossible to lose.',
};

export const TEAM: TeamMember[] = [
  { name: 'Ishtiaq Ahmed', initials: 'IA', role: 'Research Scientist', focus: 'Risk models and the project signals behind every prediction.' },
  { name: 'Umar Raees', initials: 'UR', role: 'Product Designer', focus: 'How ScopeIQ looks, reads and feels for PMs and clients.' },
  { name: 'Iqra Khan', initials: 'IK', role: 'Quality Assurance Lead', focus: 'Testing every release before it reaches a real project.' },
];

export const STORY = {
  eyebrow: 'Why we are building it',
  title: 'Projects rarely fail in one moment. They drift.',
  paragraphs: [
    'A request on a call, a third round of revisions, a "small" extra page. Each looks harmless, and none of them is written down with a price. By the time the deadline moves, nobody can say when it was agreed.',
    'Task tools track what to do next. ScopeIQ keeps track of what was agreed, what changed, and what that change costs, so project managers and clients have the same conversation from the same facts.',
  ],
} as const;

export const BELIEFS: Belief[] = [
  { icon: FileSignature, title: 'Write it down', body: 'The accepted proposal is the source of truth. Every change is measured against it.' },
  { icon: Calculator, title: 'Price every change', body: 'No request is approved before its days and budget are visible to both sides.' },
  { icon: Lightbulb, title: 'Show the why', body: 'An AI score is only useful with the factors behind it, so every prediction shows them.' },
];

export const ROADMAP: RoadmapItem[] = [
  { stage: 'Live', title: 'The shared workspace', body: 'Proposals, client invites, milestones, scope changes, tickets, chat and activity.' },
  { stage: 'Live', title: 'AI insights', body: 'Delay probability, risk level, health score, anomaly flags and change impact estimates.' },
  { stage: 'Next', title: 'Drift and cost prediction', body: 'Scope drift and cost-overrun models, trained on real project history.' },
  { stage: 'Later', title: 'Integrations', body: 'Connections to the tools teams already use.' },
];

export const ABOUT_CTA = {
  title: 'Running client projects? We would like to hear from you.',
  body: 'ScopeIQ is in early access. Tell us how your team handles scope today, and we will show you what we are building.',
  primary: 'Contact the team',
  linkedin: 'https://www.linkedin.com/company/scopeiqq/',
} as const;
