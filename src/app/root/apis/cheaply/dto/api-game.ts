export interface ApiGameRound {
  id: string;
  sport: string;
  imageUrl: string;
  /** Used when imageUrl cannot be loaded */
  fallbackImageUrl: string;
}

export interface ApiGame {
  id: string;
  offerId: string;
  rounds: ApiGameRound[];
}
