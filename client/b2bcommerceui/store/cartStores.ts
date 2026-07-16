import { create } from "zustand";
import { CartStoreStateType, CartStoreActionsType } from "@/app/type";
import { devtools, persist, createJSONStorage } from "zustand/middleware";
import { stat } from "fs";
import { fa } from "zod/locales";

const useCartStore = create<CartStoreStateType & CartStoreActionsType>()(
  persist(
    (set) => ({
      cart: [],
      hasHydrated : false,
      addToCart: (product) =>
        set((state) => {
          const existingindex = state.cart.findIndex(p => p.id === product.id && p.selectedColor === product.selectedColor 
            && p.selectedSize === product.selectedSize
           )

           if (existingindex !== -1)
           {
            const updatedCart = [...state.cart];
            updatedCart[existingindex].quantity += product.quantity || 1;
            return {cart :updatedCart};
           }
           return {
            cart : [...state.cart, {
              ...product, quantity:product.quantity || 1
            }]
           }
        }),
      removeFromCart: (product) =>
        set((state) => ({
          cart: state.cart.filter((p) => !(p.id === product.id
            && p.selectedColor === product.selectedColor
            && p.selectedSize === product.selectedSize
          )),
        })),
      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "cart",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage : () => (state) => {
        if(state)
          state.hasHydrated = true;
      }
    },
  ),
);

export default useCartStore;
