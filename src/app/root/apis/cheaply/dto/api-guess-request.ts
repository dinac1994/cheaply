export interface ApiGuessRequest {
  gameId: string;
  roundId: string;
  /** Relative position on the image, 0..1 */
  x: number;
  y: number;
}
