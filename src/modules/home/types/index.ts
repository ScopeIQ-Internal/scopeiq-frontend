import type { LucideIcon } from 'lucide-react';

export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface DriftEvent {
  week: string;
  icon: LucideIcon;
  title: string;
  source: string;
  days: number;
  budget: number;
  tone: 'baseline' | 'change' | 'outcome';
  tags?: string[];
}

export interface PainPoint {
  title: string;
  body: string;
}

export interface Principle {
  icon: LucideIcon;
  title: string;
  body: string;
  visual: 'baseline' | 'changes' | 'gauge';
}

export interface FlowStep {
  who: string;
  title: string;
  body: string;
  screenTitle: string;
}

export type ModuleDemoKind = 'proposal' | 'milestones' | 'scope' | 'tickets' | 'chat' | 'activity';

export interface ProductModule {
  icon: LucideIcon;
  title: string;
  body: string;
  demo: ModuleDemoKind;
  wide?: boolean;
}

export interface AudienceContent {
  key: 'pm' | 'client';
  tab: string;
  icon: LucideIcon;
  title: string;
  lead: string;
  points: { title: string; body: string }[];
}

export interface AiSignal {
  icon: LucideIcon;
  title: string;
  body: string;
  soon?: boolean;
}

export interface LiveRequest {
  title: string;
  kind: string;
  days: number;
  budget: number;
  modules: number;
  health: number;
  delay: number;
}

export interface SimulationResult {
  delay: number;
  health: number;
  level: RiskLevel;
  factor: string;
  action: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  company: string;
  message: string;
}
