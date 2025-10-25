import * as RNIap from 'react-native-iap';
import { Platform } from 'react-native';
import { StorageService } from '../storage/MMKVStorage';
import { SubscriptionProduct } from '../../types/global';

const PRODUCT_IDS = Platform.select({
  ios: ['voicevault_pro_monthly', 'voicevault_pro_annual'],
  android: [],
}) || [];

class IAPService {
  private products: RNIap.Product[] = [];
  private isInitialized = false;

  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      await RNIap.initConnection();

      // Get products
      if (PRODUCT_IDS.length > 0) {
        const products = await RNIap.getSubscriptions({ skus: PRODUCT_IDS });
        this.products = products;
      }

      // Check existing purchases
      await this.restorePurchases();

      // Listen to purchase updates
      RNIap.purchaseUpdatedListener(async purchase => {
        const receipt = purchase.transactionReceipt;

        if (receipt) {
          try {
            // Validate receipt with your server (if applicable)
            await this.validatePurchase(purchase);

            // Finish transaction
            await RNIap.finishTransaction({ purchase, isConsumable: false });

            // Update premium status
            StorageService.setIsPremium(true);
            StorageService.set(
              'premium.subscriptionExpiry',
              Date.now() + 365 * 24 * 60 * 60 * 1000
            );
          } catch (error) {
            console.error('Purchase validation failed:', error);
          }
        }
      });

      RNIap.purchaseErrorListener(error => {
        console.warn('Purchase error:', error);
      });

      this.isInitialized = true;
    } catch (error) {
      console.error('IAP initialization error:', error);
    }
  }

  async getProducts(): Promise<SubscriptionProduct[]> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    return this.products.map(product => ({
      productId: product.productId,
      price: product.price,
      localizedPrice: product.localizedPrice,
      currency: product.currency,
      title: product.title,
      description: product.description,
      subscriptionPeriod: product.productId.includes('annual') ? 'annual' : 'monthly',
    }));
  }

  async purchaseProduct(productId: string): Promise<boolean> {
    try {
      await RNIap.requestSubscription({ sku: productId });
      return true;
    } catch (error) {
      console.error('Purchase failed:', error);
      return false;
    }
  }

  async restorePurchases(): Promise<boolean> {
    try {
      const purchases = await RNIap.getAvailablePurchases();

      if (purchases.length > 0) {
        // User has active subscription
        StorageService.setIsPremium(true);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Restore purchases failed:', error);
      return false;
    }
  }

  private async validatePurchase(purchase: RNIap.Purchase): Promise<boolean> {
    // In production, validate with your backend server
    // Send receipt to server for verification
    // For now, just returning true
    return true;
  }

  async checkSubscriptionStatus(): Promise<boolean> {
    const isPremium = StorageService.getIsPremium();
    const expiry = StorageService.get('premium.subscriptionExpiry') as number;

    if (!isPremium) return false;

    if (expiry && expiry < Date.now()) {
      // Subscription expired
      StorageService.setIsPremium(false);
      return false;
    }

    return true;
  }

  isPremium(): boolean {
    return StorageService.getIsPremium();
  }

  async cleanup(): Promise<void> {
    await RNIap.endConnection();
  }
}

export const iapService = new IAPService();
