import wallets from '../data/wallets.json';
import { watchWallets } from '../src/walletWatcher';

async function main() {
  const addresses = wallets.map((wallet) => wallet.address);
  const updates = await watchWallets(addresses);
  updates.forEach((line) => console.log(line));
}

main().catch((error) => {
  console.error('Wallet watch failed:', error);
  process.exit(1);
});
