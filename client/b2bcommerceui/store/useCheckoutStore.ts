import { create } from "zustand";
import { persist } from "zustand/middleware";



type CheckoutState = {
  activeStep: number;
  shippingData: any | null;
  setActiveStep: (step: number) => void;
  setShippingData: (data: any) => void;
  resetCheckout: () => void;
};

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      activeStep: 1,
      shippingData: null,

      setActiveStep: (step) => set({ activeStep: step }),

      setShippingData: (data) =>
        set({
          shippingData: data,
          activeStep: 3, // move to payment automatically
        }),

      resetCheckout: () =>
        set({
          activeStep: 1,
          shippingData: null,
        }),
    }),
    {
      name: "checkout-storage",
    }
  )
);