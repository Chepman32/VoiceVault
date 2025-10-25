import { useSubscriptionStore } from '../stores/subscriptionStore';
import { useEffect } from 'react';

export const useSubscription = () => {
  const subscriptionStore = useSubscriptionStore();

  useEffect(() => {
    subscriptionStore.loadProducts();
    subscriptionStore.checkStatus();
  }, []);

  return subscriptionStore;
};
