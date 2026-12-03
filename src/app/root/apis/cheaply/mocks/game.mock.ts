import { ApiGameRound, ApiPoint } from '../dto/api-game';

/**
 * Game images live in src/assets/Images. image-1..3.jpg are the original photos from
 * src/assets/Images/originals with the ball removed. The placeholders are used only if a photo fails to load.
 */
export const GAME_ROUNDS_MOCK: ApiGameRound[] = [
  { id: 'round-1', sport: 'Tennis', imageUrl: 'assets/Images/image-1.jpg', fallbackImageUrl: 'assets/Images/placeholder-1.svg', width: 548, height: 817 },
  { id: 'round-2', sport: 'Football', imageUrl: 'assets/Images/image-2.jpg', fallbackImageUrl: 'assets/Images/placeholder-2.svg', width: 703, height: 940 },
  { id: 'round-3', sport: 'American football', imageUrl: 'assets/Images/image-3.jpg', fallbackImageUrl: 'assets/Images/placeholder-3.svg', width: 356, height: 498 }
];

/** Where the ball was before it was removed (server-side secret, only revealed after a guess). */
export const BALL_POSITIONS_MOCK: Record<string, ApiPoint> = {
  'round-1': { x: 0.471, y: 0.027 },
  'round-2': { x: 0.380, y: 0.795 },
  'round-3': { x: 0.250, y: 0.094 }
};

/** Colour of the current user's circle. */
export const YOU_COLOR = '#7c5cff';

export interface SimulatedPlayer {
  userId: string;
  username: string;
  color: string;
  /** Always ends up closer than everybody else (demo). */
  winner?: boolean;
  /** Guess distance range in px of the original photo */
  minPx?: number;
  maxPx?: number;
}

/** Four simulated opponents who "play" alongside the user (ids 90000-99999). Their usernames are not stored with the guesses. */
export const SIMULATED_PLAYERS_MOCK: SimulatedPlayer[] = [
  { userId: '90417', username: 'LuckyLana_21', color: '#ec4899', winner: true },
  { userId: '93852', username: 'marko.zg', color: '#f59e0b', minPx: 35, maxPx: 120 },
  { userId: '96028', username: 'ivy_plays', color: '#06b6d4', minPx: 50, maxPx: 170 },
  { userId: '98736', username: 'TomTheBidder', color: '#a3e635', minPx: 70, maxPx: 230 }
];
