"use client";

import { ProductType } from "@/app/type";
import useCartStore from "@/store/cartStores";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-toastify";
const ProductCard = ({ product }: { product: ProductType }) => {
  const [productTypes, setproductTypes] = useState({
    size: product.sizes[0],
    color: product.colors[0],
  });
  const handleProductType = ({
    type,
    value,
  }: {
    type: "size" | "color";
    value: string;
  }) => {
    setproductTypes((prev) => ({
      ...prev,
      [type]: value,
    }));
  };

  const { addToCart } = useCartStore();

  const handleaddToCart = () => {
    addToCart({
      ...product,
      quantity: 1,
      selectedSize: productTypes.size,
      selectedColor: productTypes.color,
    });
    toast.success("Product Added to Cart");
  };

  return (
    <div className="shadow-lg rounded-lg overflow-hidden">
      {/* Image */}
      <div>
        <Link href={`/products/${product.id}`}>
          <div className="relative aspect-2/3">
            <Image
              src={product.images[productTypes.color]}
              alt={product.name}
              fill
              className="object-cover hover:scale-125 transition-all duration-300"
            />
          </div>
        </Link>
      </div>
      {/* Product Info */}
      <div className="flex flex-col p-4 gap-4">
        <h1 className="font-medium">{product.name}</h1>
        <p className="text-sm text-gray-500">{product.shortDescription}</p>
        <div className="flex items-center gap-4 text-xs">
          {/* Sizes */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Sizes</span>
            <select
              name="size"
              id="size"
              className="ring ring-gray-300 rounded-md px-2 py-1"
              onChange={(e) =>
                handleProductType({ type: "size", value: e.target.value })
              }
            >
              {product.sizes.map((size) => (
                <option key={size} value={size}>
                  {" "}
                  {size}
                </option>
              ))}
            </select>
          </div>
          {/* Colors */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Color</span>
            <div className="flex items-center gap-2">
              {product.colors.map((color) => (
                <div
                  className={`cursor-pointer border ${productTypes.color === color ? "border-gray-400" : "border-gray-200"} rounded-full p-[1.2px]`}
                  key={color}
                  onClick={(e) =>
                    handleProductType({ type: "color", value: color })
                  }
                >
                  <div
                    className="w-3.5 h-3.5 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Price and Add to Cart */}
      <div className="flex items-center justify-between mb-2 px-2">
        <p className="font-medium px-3 ">${product.price.toFixed(2)}</p>
        <button
          onClick={handleaddToCart}
          className="ring-1 ring-gray-200 shadow-lg rounded-md px-2 py-1 text-sm cursor-pointer
 hover:text-white hover:bg-black transition-all  duration-300 flex items-center gap-2 active:scale-95"
        >
          <ShoppingCart className="w-4 h-4"></ShoppingCart>
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
