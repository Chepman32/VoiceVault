export interface SubscriptionProduct {
  productId: string;
  price: string;
  localizedPrice: string;
  currency: string;
  title: string;
  description: string;
  subscriptionPeriod: 'monthly' | 'annual';
}

export interface SearchFilters {
  query: string;
  folders: string[];
  tags: string[];
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
  durationRange: {
    min: number | null;
    max: number | null;
  };
  onlyFavorites: boolean;
}

export type SortOption = 'date-desc' | 'date-asc' | 'duration-desc' | 'duration-asc' | 'title-asc' | 'title-desc';

export type ViewMode = 'list' | 'grid';
