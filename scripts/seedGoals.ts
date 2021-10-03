import { addGoal, Goal } from '../src/goalStore';

const bonusGoal: Goal = {
  id: 'goal-003',
  title: 'Draft movement tracker',
  description: 'Sketch a rhythm log that captures what dev tasks happened between midnight and 3am.',
  targetDate: '2021-10-30',
  progress: 0,
  tags: ['logs', 'tools'],
  nightlyFocus: 'Outline data fields for late night checkpoints'
};

async function main() {
  console.log('Seeding an extra goal...');
  try {
    await addGoal(bonusGoal);
    console.log('Seed completed.');
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

main();
