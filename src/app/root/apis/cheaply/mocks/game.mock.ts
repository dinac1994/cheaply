import { ApiGameRound } from '../dto/api-game';

/**
 * Game images live in src/assets/Images. image-1..3.jpg are the original photos from
 * src/assets/Images/originals with the ball removed. The placeholders are used only if a photo fails to load.
 */
export const GAME_ROUNDS_MOCK: ApiGameRound[] = [
  { id: 'round-1', sport: 'Tennis', imageUrl: 'assets/Images/image-1.jpg', fallbackImageUrl: 'assets/Images/placeholder-1.svg' },
  { id: 'round-2', sport: 'Football', imageUrl: 'assets/Images/image-2.jpg', fallbackImageUrl: 'assets/Images/placeholder-2.svg' },
  { id: 'round-3', sport: 'American football', imageUrl: 'assets/Images/image-3.jpg', fallbackImageUrl: 'assets/Images/placeholder-3.svg' }
];
