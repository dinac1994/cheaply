import { ApiCategoryId } from './api-category';

export interface ApiOffer {
  id: string;
  categoryId: ApiCategoryId;
  title: string;
  address: string;
  city: string;
  distanceKm: number;
  highlights: string[];
  icon: string;
  /** Price of a single play */
  price: number;
  currency: 'EUR';
  /** Estimated value of the prize */
  marketValue: number;
  drawDate: string;
}
