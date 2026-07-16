"use client";

import useCartStore from "@/store/cartStores";
import { ShoppingCartIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

const ShoopingCartIcon = () => {
  const { cart , hasHydrated } = useCartStore();
  if(!hasHydrated) return null;
  return (
    <div>
      <Link href="/cart" className="relative">
        <ShoppingCartIcon className="w-6 h-6 text-gray-600" />
        <span className="absolute -top-3 -right-3 bg-amber-300 text-gray-600 rounded-lg w-4 h-4 flex items-center justify-center text-xs font-medium">
          {cart.reduce((acc,item) => acc + item.quantity , 0)}
        </span>
      </Link>
    </div>
  );
};

export default ShoopingCartIcon;
