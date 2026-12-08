import {
  BrainCircuit, Briefcase, Calculator, CalendarX, FileCheck2, FileSignature, FileText, Flag, GitCompareArrows,
  GitPullRequestArrow, HeartPulse, History, Mail, MessageCircle, MessagesSquare, PenTool, Phone, Radar,
  ScanSearch, Ticket, Timer, TrendingUp, UserRound,
} from 'lucide-react';

import type {
  AiSignal, AudienceContent, DriftEvent, FlowStep, LiveRequest, PainPoint, Principle, ProductModule,
} from '../types';

/** Sample project used by every product preview on the page. */
export const SAMPLE = {
  project: 'Atlas mobile app',
  budget: 24000,
  items: 14,
  launch: { year: 2026, month: 5, day: 8 },
  health: 86,
  delay: 18,
} as const;

export const HERO = {
  badge: 'Scope changes with AI impact estimates',
  title: ['Every', 'scope', 'change,', '*priced', 'before', 'anyone', 'says', 'yes.'],
  lead: 'ScopeIQ is the shared workspace for project managers and their clients. Agree the scope, log every change with its cost and timeline, and see delivery risk before it becomes a missed date.',
  primary: 'Get started',
  hint: 'Scroll to play the project',
  captions: [
    'Sample project · scroll to play',
    '1 · The client asks for Apple Pay',
    '2 · ScopeIQ estimates the impact',
    '3 · Days, budget and risk update',
    '4 · The PM approves with a note',
    '5 · Everyone sees the new plan',
  ],
} as const;

/** Requests the hero's live card cycles through on its own. */
export const LIVE_REQUESTS: LiveRequest[] = [
  { title: 'Add Apple Pay at checkout', kind: 'Addition', days: 6, budget: 3400, modules: 2, health: -8, delay: 16 },
  { title: 'Export reports to CSV', kind: 'Addition', days: 3, budget: 1200, modules: 1, health: -3, delay: 6 },
  { title: 'Onboarding: 3 to 4 screens', kind: 'Modification', days: 2, budget: 900, modules: 1, health: -2, delay: 4 },
];

export const DRIFT_EVENTS: DriftEvent[] = [
  { week: 'Week 1', icon: FileSignature, title: 'Proposal signed', source: '10 weeks, $24,000, 14 deliverables. Everyone agrees.', days: 0, budget: 0, tone: 'baseline', tags: ['Baseline set'] },
  { week: 'Week 3', icon: Phone, title: '"Can we just add a filter?"', source: 'Said on a call. Never written down.', days: 3, budget: 1200, tone: 'change' },
  { week: 'Week 5', icon: PenTool, title: 'Third round of design revisions', source: 'Nobody counted the hours.', days: 5, budget: 2100, tone: 'change' },
  { week: 'Week 6', icon: MessageCircle, title: 'A "quick" admin dashboard', source: 'Agreed in a message thread.', days: 8, budget: 3400, tone: 'change' },
  { week: 'Week 8', icon: Mail, title: 'Switch payment provider', source: 'Mentioned in an email reply.', days: 5, budget: 1200, tone: 'change' },
  { week: 'Week 10', icon: CalendarX, title: 'Launch slips three weeks', source: 'The client is surprised. The PM absorbs the cost.', days: 0, budget: 0, tone: 'outcome', tags: ['+21 days', '+$7,900'] },
];

export const PAIN_POINTS: PainPoint[] = [
  { title: 'No shared baseline', body: 'The original agreement lives in a PDF nobody opens, so every conversation starts from memory.' },
  { title: 'Changes without a price', body: 'Requests get accepted before anyone works out what they cost in days or money.' },
  { title: 'Risk shows up too late', body: 'Delays become visible on the deadline itself, when the only option left is an awkward call.' },
];

export const PRINCIPLES: Principle[] = [
  { icon: FileCheck2, title: 'Scope transparency', body: 'The accepted proposal becomes the baseline: deliverables, milestones, budget and timeline, visible to both sides.', visual: 'baseline' },
  { icon: GitCompareArrows, title: 'Change intelligence', body: 'Every addition, removal or edit is a request with a budget and timeline impact, and a decision both sides see.', visual: 'changes' },
  { icon: Radar, title: 'Predictive insight', body: 'Project activity feeds models that estimate delay probability, risk level and health, with the factors behind them.', visual: 'gauge' },
];

export const FLOW_STEPS: FlowStep[] = [
  { who: 'Project manager', title: 'Write the proposal', body: 'Deliverables, milestones, budget and timeline in one structured proposal.', screenTitle: 'New proposal' },
  { who: 'Client', title: 'Review and accept', body: 'The client gets an invite, reads it, then accepts, rejects or asks for a revision.', screenTitle: 'Client inbox' },
  { who: 'Both sides', title: 'Work in one workspace', body: 'Acceptance creates the project. Milestones, tickets, chat and updates live there.', screenTitle: 'Atlas mobile app · Workspace' },
  { who: 'ScopeIQ', title: 'Watch the signals', body: 'Changes and activity are measured against the baseline, and the AI flags risk early.', screenTitle: 'Atlas mobile app · AI insights' },
];

export const PRODUCT_MODULES: ProductModule[] = [
  { icon: FileText, title: 'Proposal management', body: 'Build proposals with deliverables, milestones, budget and timeline. Invite the client by email; they accept, reject or request a revision.', demo: 'proposal', wide: true },
  { icon: Flag, title: 'Milestones', body: 'Planned dates, status and progress.', demo: 'milestones' },
  { icon: GitPullRequestArrow, title: 'Scope & changes', body: 'Every change with impact and a decision.', demo: 'scope' },
  { icon: Ticket, title: 'Tickets', body: 'Client requests and issues, tracked to resolved.', demo: 'tickets' },
  { icon: MessagesSquare, title: 'Project chat', body: 'PM and client talk next to the work.', demo: 'chat' },
  { icon: History, title: 'Updates & activity', body: 'PM status updates and a full history of changes, decisions and who did what. Nobody has to rebuild a project from email again.', demo: 'activity', wide: true },
];

export const AUDIENCES: AudienceContent[] = [
  {
    key: 'pm', tab: 'Project managers', icon: Briefcase,
    title: 'Run client work without the guesswork.',
    lead: 'Keep the agreed scope, the changes and the delivery risk in one view, so every yes or no to a request has numbers behind it.',
    points: [
      { title: 'Scope you can point to', body: 'The accepted proposal is the baseline every change is measured against.' },
      { title: 'Changes with a price', body: 'Each request carries its budget and timeline impact before you decide.' },
      { title: 'Milestones and tickets together', body: 'Track progress and resolve client issues without switching tools.' },
      { title: 'Early warnings', body: 'Delay probability, risk level and suggested actions from the AI.' },
    ],
  },
  {
    key: 'client', tab: 'Clients', icon: UserRound,
    title: 'Know exactly what you are paying for.',
    lead: 'See the proposal you accepted, how the project is moving, and what every change will cost before you approve it.',
    points: [
      { title: 'Clear proposals', body: 'Review deliverables, milestones, budget and timeline, then accept or ask for a revision.' },
      { title: 'Progress you can see', body: 'Milestones and PM updates in your own view of the project.' },
      { title: 'Requests that get tracked', body: 'Raise tickets and change requests instead of losing them in email.' },
      { title: 'A direct line', body: 'Project chat with your PM, next to the work it is about.' },
    ],
  },
];

export const AI_SIGNALS: AiSignal[] = [
  { icon: Timer, title: 'Delay probability', body: 'The chance the project misses its planned end date, updated as work and changes come in.' },
  { icon: HeartPulse, title: 'Health score and risk level', body: 'One number and a level, with suggested actions for the PM.' },
  { icon: ScanSearch, title: 'Anomaly detection', body: 'Flags activity that breaks from the project’s normal pattern.' },
  { icon: Calculator, title: 'Change impact', body: 'Estimated extra days and budget for a requested revision.' },
  { icon: TrendingUp, title: 'Scope drift and cost-overrun risk', body: 'Measured today as indicators. Predictions follow once there is enough real project history.', soon: true },
];

export const AI_COPY = {
  icon: BrainCircuit,
  eyebrow: 'AI intelligence',
  title: 'See where a project is heading, and why.',
  lead: 'ScopeIQ’s models read the project’s own signals: scope growth, revision requests, ticket age, budget against what was approved, and how recently the PM posted an update. Every score shows the factors behind it.',
  honesty: 'Current models are trained on simulated project data, and each prediction shows its model version. They will be retrained on real, completed ScopeIQ projects as those accumulate.',
  simNote: 'Illustrative numbers for this page. In the product the simulator runs on the project’s real data.',
} as const;

export const ACTIVITY_FEED = [
  { who: 'PM approved', what: 'Apple Pay at checkout' },
  { who: 'Milestone done', what: 'Design system' },
  { who: 'Client opened', what: 'Receipt order number' },
  { who: 'PM posted', what: 'Weekly update' },
  { who: 'Client requested', what: 'Dark mode for settings' },
  { who: 'Client accepted', what: 'Proposal v2' },
] as const;

export const EXPLAINER_VIDEO = {
  src: '/videos/scopeiq-product-explainer.mp4',
  poster: '/videos/scopeiq-product-explainer-poster.jpg',
  captions: '/videos/scopeiq-product-explainer.en.vtt',
  title: 'ScopeIQ product explainer',
  button: 'What is ScopeIQ?',
  duration: '1:26',
} as const;

export const PLAYER_LABELS = {
  close: 'Close video',
  play: 'Play',
  pause: 'Pause',
  mute: 'Mute',
  unmute: 'Unmute',
  captionsOn: 'Turn captions on',
  captionsOff: 'Turn captions off',
  fullscreen: 'Full screen',
  exitFullscreen: 'Exit full screen',
  seek: 'Seek',
  volume: 'Volume',
  endTitle: 'Every scope change, priced before anyone says yes.',
  endCta: 'Get started',
  replay: 'Watch again',
} as const;

/** Seconds skipped by the arrow keys in the explainer player. */
export const PLAYER_SEEK_STEP = 5;
/** Hide the player controls after this long without pointer movement. */
export const PLAYER_IDLE_MS = 2500;

export const CTA = {
  title: 'Start your next project with the scope in writing.',
  body: 'Create a proposal, invite your client and run the project in one workspace. ScopeIQ is in early access, and your feedback shapes what ships next.',
  primary: 'Get started',
  secondary: 'Meet the team',
} as const;
