import { readGoals } from '../src/goalStore';
import { buildNightPlan } from '../src/planner';
import { focusCalls, nightlyReview } from '../src/notifier';
import { computeDueSoon, formatProgress } from '../src/utils';
import { summarizeProgress } from '../src/insights';
import { info, error } from '../src/logger';

async function main() {
  const goals = await readGoals();
  console.log('');
  info('Nightly review:');
  nightlyReview(goals).forEach((line) => console.log(line));
  console.log('');
  info('Plan for tonight:');
  const plan = buildNightPlan(goals);
  plan.forEach(({ milestone, tasks }) => {
    console.log(`- ${milestone}`);
    tasks.forEach((task) => console.log(`  * ${task}`));
  });
  console.log('');
  info('Focus callouts:');
  focusCalls(goals).forEach((line) => console.log(`> ${line}`));

  const dueSoon = computeDueSoon(goals);
  if (dueSoon.length) {
    console.log('');
    info('Due soon (next 10 days):');
    dueSoon.forEach((goal) => console.log(`  * ${formatProgress(goal)} (due ${goal.targetDate})`));
  }
  console.log('');
  info('Insights:');
  console.log(`  * ${summarizeProgress(goals)}`);
}

main().catch((runnerError) => {
  error(`Nightly runner failed: ${runnerError}`);
  process.exit(1);
});
