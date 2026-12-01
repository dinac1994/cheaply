import { ApiNotification } from '../dto/api-notification';

export const NOTIFICATIONS_MOCK: ApiNotification[] = [
  {
    id: 'ntf-1',
    title: 'Winner drawn for the game you played!',
    preview: 'Studio near the main square · Ulica Nikole Tesle 9',
    message: 'After a month of play, the jackpot for the studio near the main square has finally been drawn. '
      + 'The lucky winner is JohnDoe1793, who takes home the apartment located at Ulica Nikole Tesle 9, Zagreb. '
      + 'It wasn’t your turn this time, but every new game is another chance. Thanks for playing, and good luck in the next draw!',
    createdAt: '2026-11-30T18:05:00',
    read: false,
    winnerUsername: 'JohnDoe1793',
    offerTitle: 'Studio near the main square',
    offerAddress: 'Ulica Nikole Tesle 9, Zagreb',
    icon: 'apartment'
  },
  {
    id: 'ntf-2',
    title: 'Winner drawn for the game you played!',
    preview: 'City hatchback · Jankomir 33',
    message: 'The wait is over! We have drawn the winner of the brand-new city hatchback. '
      + 'Congratulations to MiaRacer_88, who will soon pick up the keys at Jankomir 33, Zagreb. '
      + 'Your bid didn’t win this round, but new cars are added every week. Keep playing!',
    createdAt: '2026-11-28T12:30:00',
    read: false,
    winnerUsername: 'MiaRacer_88',
    offerTitle: 'City hatchback',
    offerAddress: 'Jankomir 33, Zagreb',
    icon: 'directions_car'
  }
];
