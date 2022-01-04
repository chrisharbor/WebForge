import assert from 'assert';
import { readGoals, updateGoalProgress } from '../src/goalStore';

async function main() {
  const goals = await readGoals();
  assert(goals.length >= 1, 'There should be at least one goal');
  const target = goals[0];
  const initialProgress = target.progress;
  const bumpedProgress = Math.min(1, initialProgress + 0.05);
  try {
    await updateGoalProgress(target.id, bumpedProgress);
    const reloaded = await readGoals();
    const refreshed = reloaded.find((goal) => goal.id === target.id);
    assert(refreshed, 'Goal should still exist');
    assert(refreshed.progress === bumpedProgress, 'Progress should reflect the bump');
    console.log('goalStore test ran successfully');
  } finally {
    await updateGoalProgress(target.id, initialProgress);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
