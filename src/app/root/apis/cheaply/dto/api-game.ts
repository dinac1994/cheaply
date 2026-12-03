/** Relative position on a photo, 0..1 from the left / top edge. */
export interface ApiPoint {
  x: number;
  y: number;
}

export interface ApiGameRound {
  id: string;
  sport: string;
  imageUrl: string;
  /** Used when imageUrl cannot be loaded */
  fallbackImageUrl: string;
  /** Original photo size in px - distances are measured in these pixels */
  width: number;
  height: number;
}

export interface ApiGame {
  id: string;
  offerId: string;
  rounds: ApiGameRound[];
}

/** Public profile of a player as shown in the game (no personal data beyond the username). */
export interface ApiPlayer {
  userId: string;
  username: string;
  /** Circle colour used for this player's guesses */
  color: string;
  isYou: boolean;
}

export interface ApiPlayerGuess extends ApiPlayer, ApiPoint {
  distancePx: number;
}

/** Returned after a guess is submitted: where the ball really was and how everybody guessed this round. */
export interface ApiRoundReveal {
  roundId: string;
  ball: ApiPoint;
  /** All players' guesses for this round, the current user included */
  guesses: ApiPlayerGuess[];
}

export type ApiWinnerRule = 'total' | 'closest-single' | 'submission-order';

export interface ApiPlayerStanding extends ApiPlayer {
  rank: number;
  guesses: ApiPoint[];
  /** Distance to the ball per round, in px of the original photo */
  distances: number[];
  total: number;
}

export interface ApiGameResults {
  offerId: string;
  rounds: (ApiGameRound & { ball: ApiPoint })[];
  /** Sorted, winner first */
  standings: ApiPlayerStanding[];
  winnerUserId: string;
  /** Which rule separated the winner from the runner-up */
  decidedBy: ApiWinnerRule;
}
