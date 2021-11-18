#!/usr/bin/env node
import chalk from 'chalk';
import { readGoals, updateGoalProgress } from './goalStore';
import { nightlyReview, focusCalls } from './notifier';
import { buildNightPlan } from './planner';
import { watchWallets } from './walletWatcher';

const commands = {
  help: () => {
    console.log(chalk.bold('NightShift Notifier CLI'));
    console.log(' Commands:');
    console.log('  status        show current goals and progress');
    console.log('  focus         list tonight focus notes');
    console.log('  plan          show a laid-out plan for restless nights');
    console.log('  update <id> <progress>   set goal progress between 0 and 1');
    console.log('  wallet <address>         get recent drops for wallet');
  }
};

async function run() {
  const [command, ...rest] = process.argv.slice(2);
  try {
    switch (command) {
      case 'status':
        {
          const goals = await readGoals();
          nightlyReview(goals).forEach((line) => console.log(line));
        }
        break;
      case 'focus':
        {
          const goals = await readGoals();
          focusCalls(goals).forEach((note) => console.log(chalk.cyan(note)));
        }
        break;
      case 'plan':
        {
          const goals = await readGoals();
          const plan = buildNightPlan(goals);
          plan.forEach(({ milestone, tasks }) => {
            console.log(chalk.magenta(milestone));
            tasks.forEach((task) => console.log(`> ${task}`));
          });
        }
        break;
      case 'update':
        {
          const [id, progressArg] = rest;
          const progress = Number(progressArg);
          if (!id || Number.isNaN(progress)) {
            throw new Error('update requires <id> <progress>');
          }
          await updateGoalProgress(id, progress);
          console.log(chalk.green('Progress updated.'));
        }
        break;
      case 'wallet':
        {
          const [address] = rest;
          if (!address) {
            throw new Error('wallet requires an address');
          }
          const updates = await watchWallets([address]);
          updates.forEach((line) => console.log(chalk.yellow(line)));
        }
        break;
      default:
        commands.help();
    }
  } catch (error) {
    console.error(chalk.red('NightShift CLI Error:'), (error as Error).message);
    process.exit(1);
  }
}

run();
