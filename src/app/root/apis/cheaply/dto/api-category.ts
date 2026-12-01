export type ApiCategoryId = 'cars' | 'apartments' | 'villas' | 'market';

export interface ApiCategory {
  id: ApiCategoryId;
  title: string;
  subtitle: string;
  icon: string;
  itemCount: number;
  /** two colours used for the tile gradient */
  accent: [string, string];
}
