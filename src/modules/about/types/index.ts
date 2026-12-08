import type { LucideIcon } from 'lucide-react';

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  focus: string;
}

export interface Belief {
  icon: LucideIcon;
  title: string;
  body: string;
}

export interface RoadmapItem {
  stage: 'Live' | 'Next' | 'Later';
  title: string;
  body: string;
}
