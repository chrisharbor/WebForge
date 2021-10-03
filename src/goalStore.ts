import { promises as fs } from 'fs';
import path from 'path';

const goalsFile = path.resolve(__dirname, '..', 'data', 'goals.json');

export type Goal = {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  progress: number;
  tags: string[];
  nightlyFocus?: string;
};

export async function readGoals(): Promise<Goal[]> {
  const raw = await fs.readFile(goalsFile, 'utf-8');
  return JSON.parse(raw) as Goal[];
}

export async function saveGoals(goals: Goal[]): Promise<void> {
  await fs.writeFile(goalsFile, JSON.stringify(goals, null, 2) + '\n', 'utf-8');
}

export async function updateGoalProgress(id: string, progress: number): Promise<Goal[]> {
  const goals = await readGoals();
  const target = goals.find((goal) => goal.id === id);
  if (!target) {
    throw new Error(`Goal ${id} not found`);
  }
  target.progress = Math.min(1, Math.max(0, progress));
  await saveGoals(goals);
  return goals;
}

export async function addGoal(goal: Goal): Promise<Goal[]> {
  const goals = await readGoals();
  goals.push(goal);
  await saveGoals(goals);
  return goals;
}
