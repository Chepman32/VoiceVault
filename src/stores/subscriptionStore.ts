import { create } from 'zustand';
import { SubscriptionProduct } from '../types/global';
import { iapService } from '../services/iap/IAPService';

interface SubscriptionStore {
  isPremium: boolean;
  products: SubscriptionProduct[];
  isLoading: boolean;

  // Actions
  loadProducts: () => Promise<void>;
  purchaseProduct: (productId: string) => Promise<boolean>;
  restorePurchases: () => Promise<boolean>;
  checkStatus: () => Promise<void>;
}

export const useSubscriptionStore = create<SubscriptionStore>((set, get) => ({
  isPremium: false,
  products: [],
  isLoading: false,

  loadProducts: async () => {
    set({ isLoading: true });
    try {
      const products = await iapService.getProducts();
      set({ products, isLoading: false });
    } catch (error) {
      console.error('Error loading products:', error);
      set({ isLoading: false });
    }
  },

  purchaseProduct: async (productId: string) => {
    const success = await iapService.purchaseProduct(productId);
    if (success) {
      set({ isPremium: true });
    }
    return success;
  },

  restorePurchases: async () => {
    const success = await iapService.restorePurchases();
    if (success) {
      set({ isPremium: true });
    }
    return success;
  },

  checkStatus: async () => {
    const isPremium = await iapService.checkSubscriptionStatus();
    set({ isPremium });
  },
}));
