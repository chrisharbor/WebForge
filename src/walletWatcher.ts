import axios from 'axios';

export type DropNote = {
  title: string;
  link: string;
  collection: string;
};

export async function fetchRecentDrops(address: string): Promise<DropNote[]> {
  const endpoint = 'https://api.opensea.io/api/v1/events';
  const params = {
    account_address: address,
    only_opensea: true,
    offset: 0,
    limit: 3
  };
  const response = await axios.get(endpoint, { params });
  const events = response.data?.asset_events ?? [];
  return events.map((event: any) => ({
    title: event.asset?.name ?? 'Untitled',
    link: event.asset ? event.asset.permalink : 'https://opensea.io',
    collection: event.asset?.collection?.name ?? 'Unknown Collection'
  }));
}

export async function watchWallets(addresses: string[]): Promise<string[]> {
  const updates: string[] = [];
  for (const address of addresses) {
    try {
      const drops = await fetchRecentDrops(address);
      updates.push(`Wallet ${address} saw ${drops.length} drop(s).`);
    } catch (error) {
      updates.push(`Wallet ${address} watcher failed: ${String(error)}`);
    }
  }
  return updates;
}
