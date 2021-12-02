import { Goal } from './goalStore';

export function formatProgress(goal: Goal): string {
  const percent = Math.round(goal.progress * 100);
  return `${goal.title}: ${percent}% complete`;
}

export function computeDueSoon(goals: Goal[], horizonDays = 10): Goal[] {
  const now = Date.now();
  const horizon = now + horizonDays * 24 * 60 * 60 * 1000;
  return goals.filter((goal) => {
    const target = new Date(goal.targetDate).valueOf();
    return target <= horizon && target >= now;
  });
}
