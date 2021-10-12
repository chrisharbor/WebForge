import { Goal } from './goalStore';

export type NightPlan = {
  milestone: string;
  tasks: string[];
};

export function buildNightPlan(goals: Goal[]): NightPlan[] {
  const plan: NightPlan[] = [];
  const incomplete = goals.filter((goal) => goal.progress < 1);
  if (!incomplete.length) {
    return [
      {
        milestone: 'Relaxed review',
        tasks: ['Everything is already complete – close the laptop and log reflections!']
      }
    ];
  }
  plan.push({
    milestone: 'Top priorities',
    tasks: incomplete.slice(0, 2).map((goal) => `Spend 25 minutes on ${goal.title}`)
  });
  const tagBuckets = new Map<string, Goal[]>();
  for (const goal of incomplete) {
    goal.tags.forEach((tag) => {
      const bucket = tagBuckets.get(tag) ?? [];
      bucket.push(goal);
      tagBuckets.set(tag, bucket);
    });
  }
  for (const [tag, bucket] of tagBuckets.entries()) {
    if (bucket.length) {
      plan.push({
        milestone: `Tag: ${tag}`,
        tasks: bucket.map((goal) => `Jot one quick note about ${goal.title}`)
      });
    }
  }
  return plan;
}
