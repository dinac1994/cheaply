import { ApiCategoryId } from './api-category';

export type ApiBidStatus = 'PENDING' | 'DRAWN';

export interface ApiActivity {
  id: string;
  offerTitle: string;
  address: string;
  categoryId: ApiCategoryId;
  icon: string;
  playedAt: string;
  drawDate: string;
  ticketNumber: string;
  status: ApiBidStatus;
}
