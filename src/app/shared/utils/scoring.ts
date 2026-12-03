import { ApiPoint, ApiWinnerRule } from '../../root/apis/cheaply/dto/api-game';

/**
 * Distance between two relative points, in whole pixels of the original photo (so wide/tall photos are fair).
 * Whole pixels keep the explanation simple: the shown per-photo distances always add up to the shown total.
 */
export const distancePx = (a: ApiPoint, b: ApiPoint, size: { width: number, height: number }) =>
  Math.round(Math.hypot((a.x - b.x) * size.width, (a.y - b.y) * size.height));

export interface Scored {
  distances: number[];
  /** Position in the stored list = submission order */
  order: number;
}

const total = (s: Scored) => s.distances.reduce((sum, d) => sum + d, 0);
const sortedAsc = (s: Scored) => [...s.distances].sort((a, b) => a - b);

/** Distances are compared at 0.01 px, so floating point noise never decides a game. */
const cmp = (a: number, b: number) => Math.round(a * 100) - Math.round(b * 100);

/**
 * Winner rules:
 * 1. lowest sum of distances over all rounds
 * 2. tie -> the closest single guess on any photo; still tied -> 2nd closest, then 3rd
 * 3. still tied -> whoever submitted first
 */
export const compareScores = (a: Scored, b: Scored) => {
  const byTotal = cmp(total(a), total(b));
  if (byTotal !== 0) {
    return byTotal;
  }
  const sa = sortedAsc(a);
  const sb = sortedAsc(b);
  for (let i = 0; i < sa.length; i++) {
    const byBest = cmp(sa[i], sb[i]);
    if (byBest !== 0) {
      return byBest;
    }
  }
  return a.order - b.order;
};

/** Which rule separated the two best players. */
export const decidingRule = (winner: Scored, runnerUp?: Scored): ApiWinnerRule => {
  if (!runnerUp || cmp(total(winner), total(runnerUp)) !== 0) {
    return 'total';
  }
  const sw = sortedAsc(winner);
  const sr = sortedAsc(runnerUp);
  return sw.some((d, i) => cmp(d, sr[i]) !== 0) ? 'closest-single' : 'submission-order';
};
