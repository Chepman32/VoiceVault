import { create } from 'zustand';

interface UIStore {
  isRecordingOverlayVisible: boolean;
  isPaywallVisible: boolean;
  activeModal: string | null;
  toastMessage: string | null;

  // Actions
  showRecordingOverlay: () => void;
  hideRecordingOverlay: () => void;
  showPaywall: () => void;
  hidePaywall: () => void;
  showModal: (modalId: string) => void;
  hideModal: () => void;
  showToast: (message: string) => void;
  hideToast: () => void;
}

export const useUIStore = create<UIStore>(set => ({
  isRecordingOverlayVisible: false,
  isPaywallVisible: false,
  activeModal: null,
  toastMessage: null,

  showRecordingOverlay: () => set({ isRecordingOverlayVisible: true }),
  hideRecordingOverlay: () => set({ isRecordingOverlayVisible: false }),

  showPaywall: () => set({ isPaywallVisible: true }),
  hidePaywall: () => set({ isPaywallVisible: false }),

  showModal: (modalId: string) => set({ activeModal: modalId }),
  hideModal: () => set({ activeModal: null }),

  showToast: (message: string) => set({ toastMessage: message }),
  hideToast: () => set({ toastMessage: null }),
}));
