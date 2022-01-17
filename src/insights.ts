import { Goal } from './goalStore';

export function summarizeProgress(goals: Goal[]): string {
  if (!goals.length) {
    return 'No goals recorded yet';
  }
  const total = goals.reduce((acc, goal) => acc + goal.progress, 0);
  const average = Math.round((total / goals.length) * 100);
  return `Average progress ${average}% across ${goals.length} goals`;
}
