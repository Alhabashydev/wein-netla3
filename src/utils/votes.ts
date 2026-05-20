import type { VoteOption } from '../types';

export function getWinner(options: VoteOption[]): VoteOption | null {
  if (options.length === 0) return null;
  const sorted = [...options].sort((a, b) => b.voters.length - a.voters.length);
  if (sorted[0].voters.length === 0) return null;
  return sorted[0];
}
