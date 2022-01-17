import { readGoals } from '../src/goalStore';
import { buildNightPlan } from '../src/planner';
import { focusCalls, nightlyReview } from '../src/notifier';
import { computeDueSoon, formatProgress } from '../src/utils';
import { summarizeProgress } from '../src/insights';

async function main() {
  const goals = await readGoals();
  console.log('Nightly review:');
  nightlyReview(goals).forEach((line) => console.log(line));
  const plan = buildNightPlan(goals);
  console.log('\nPlan for tonight:');
  plan.forEach(({ milestone, tasks }) => {
    console.log(`- ${milestone}`);
    tasks.forEach((task) => console.log(`  * ${task}`));
  });
  console.log('\nFocus callouts:');
  focusCalls(goals).forEach((line) => console.log(`> ${line}`));

  const dueSoon = computeDueSoon(goals);
  if (dueSoon.length) {
    console.log('\nDue soon (next 10 days):');
    dueSoon.forEach((goal) => console.log(`  * ${formatProgress(goal)} (due ${goal.targetDate})`));
  }
  console.log('\nInsights:');
  console.log(`  * ${summarizeProgress(goals)}`);
}

main().catch((error) => {
  console.error('Nightly runner failed:', error);
  process.exit(1);
});
