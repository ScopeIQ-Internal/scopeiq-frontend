import { SAMPLE } from '../constants';
import type { RiskLevel, SimulationResult } from '../types';

const clamp = (v: number, min = 0, max = 1): number => Math.min(max, Math.max(min, v));

/** Pure helpers for the home page's sample-project animations. */
export const homeHelper = {
  clamp,

  money: (v: number): string => `$${Math.round(v).toLocaleString('en-US')}`,

  /** Sample launch date shifted by a number of days, e.g. "Jun 14". */
  launchDate: (shiftDays: number): string => {
    const { year, month, day } = SAMPLE.launch;
    return new Date(year, month, day + shiftDays).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  },

  /** Hero scroll story step (0 idle, 1..5 playing) from pinned-section progress. */
  heroStep: (p: number): number => (p < 0.38 ? 0 : Math.min(5, 1 + Math.floor(clamp((p - 0.42) / 0.5) * 5))),

  /** Seconds as m:ss for the video player, e.g. "1:05". */
  formatTime: (seconds: number): string => {
    const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
    return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, '0')}`;
  },

  riskLevel: (delay: number): RiskLevel => (delay >= 60 ? 'High' : delay >= 35 ? 'Medium' : 'Low'),

  /** Illustrative what-if model for the marketing simulator (not the production model). */
  simulate: (scopeDays: number, revisions: number, daysSinceUpdate: number): SimulationResult => {
    const weights: [number, string, string][] = [
      [0.11 * scopeDays, 'the extra scope', 're-baseline the timeline with the client'],
      [0.22 * revisions, 'revision requests', 'agree a revision limit with the client'],
      [0.13 * daysSinceUpdate, 'the gap since the last PM update', 'post a status update to the client'],
    ];
    const z = -2.1 + weights.reduce((s, [w]) => s + w, 0);
    const delay = Math.round(100 / (1 + Math.exp(-z)));
    const health = Math.round(clamp(94 - 1.1 * scopeDays - 2.4 * revisions - 1.5 * daysSinceUpdate, 12, 98));
    const [, factor, action] = [...weights].sort((a, b) => b[0] - a[0])[0];
    return { delay, health, level: homeHelper.riskLevel(delay), factor, action };
  },
};
