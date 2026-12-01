import { ApiUser } from '../dto/api-user';
import { ApiWinner } from '../dto/api-winner';

export const USER_MOCK: ApiUser = {
  username: 'alex.player',
  fullName: 'Alex Horvat',
  email: 'alex.player@example.com',
  city: 'Zagreb',
  memberSince: '2026-03-14',
  gamesPlayed: 27,
  activeBids: 2,
  balance: 12.5
};

export const RECENT_WINNERS_MOCK: ApiWinner[] = [
  { username: 'JohnDoe1793', prize: 'Studio, Ulica Nikole Tesle 9', icon: 'apartment', date: '2026-11-30' },
  { username: 'MiaRacer_88', prize: 'City hatchback', icon: 'directions_car', date: '2026-11-28' },
  { username: 'ivana.k', prize: 'Weekend for two in Rome', icon: 'flight_takeoff', date: '2026-11-25' },
  { username: 'dado_zg', prize: 'Gaming console bundle', icon: 'sports_esports', date: '2026-11-22' }
];
