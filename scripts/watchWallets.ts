import wallets from '../data/wallets.json';
import { watchWallets } from '../src/walletWatcher';
import { info, error } from '../src/logger';

async function main() {
  const addresses = wallets.map((wallet) => wallet.address);
  const updates = await watchWallets(addresses);
  updates.forEach((line) => info(line));
}

main().catch((watchError) => {
  error(`Wallet watch failed: ${watchError}`);
  process.exit(1);
});
