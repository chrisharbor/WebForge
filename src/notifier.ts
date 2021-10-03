import chalk from 'chalk';
import { Goal } from './goalStore';

export function nightlyReview(goals: Goal[]): string[] {
  return goals.map((goal) => {
    const percent = Math.round(goal.progress * 100);
    const head = chalk.bold(goal.title);
    const body = `${goal.description} — ${percent}% complete`;
    return `${head}: ${body}`;
  });
}

export function focusCalls(goals: Goal[]): string[] {
  return goals
    .filter((goal) => goal.nightlyFocus)
    .map((goal) => `${goal.title} focus: ${goal.nightlyFocus}`);
}
