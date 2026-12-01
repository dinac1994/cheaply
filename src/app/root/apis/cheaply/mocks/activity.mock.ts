import { ApiActivity } from '../dto/api-activity';

export const ACTIVITY_MOCK: ApiActivity[] = [
  { id: 'act-1', offerTitle: 'Studio near the main square', address: 'Ulica Nikole Tesle 9, Zagreb', categoryId: 'apartments', icon: 'apartment', playedAt: '2026-11-03T20:14:00', drawDate: '2026-11-30', ticketNumber: 'CH-48213', status: 'DRAWN' },
  { id: 'act-2', offerTitle: 'City hatchback', address: 'Jankomir 33, Zagreb', categoryId: 'cars', icon: 'directions_car', playedAt: '2026-11-12T08:41:00', drawDate: '2026-11-28', ticketNumber: 'CH-50977', status: 'DRAWN' },
  { id: 'act-3', offerTitle: 'Seafront villa in the bay', address: 'Obala Vladimira Nazora 31, Rovinj', categoryId: 'villas', icon: 'villa', playedAt: '2026-11-25T19:02:00', drawDate: '2027-02-02', ticketNumber: 'CH-61540', status: 'PENDING' },
  { id: 'act-4', offerTitle: 'Next-gen gaming console bundle', address: 'City Center One, Jankomir 33, Zagreb', categoryId: 'market', icon: 'sports_esports', playedAt: '2026-11-29T21:47:00', drawDate: '2026-12-06', ticketNumber: 'CH-63318', status: 'PENDING' }
];
