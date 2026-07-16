"use client";

import { AdminAPIRes, Category } from "@/app/type";
import { publicApi } from "@/lib/api/publicApi";
import { Delete, DeleteIcon, RecycleIcon, Trash2 } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { toast } from "react-toastify";

const sizeOptions = ["XS", "S", "M", "L", "XL"];
const colorOptions = ["Black", "White", "Red", "Blue", "Green"];

type Variant = {
  size: string;
  color: string;
  price: number | "";
  stock: number | "";
  sku: string;
  image?: string;
};

export default function ProductForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);

  const mainImageRef = useRef<HTMLInputElement | null>(null);

  const [resetKey, setResetKey] = useState(Date.now());

  const [variants, setVariants] = useState<Variant[]>([
    { size: "", color: "", price: "", stock: "", sku: "" },
  ]);

  const fetchCategories = async () => {
    try {
      const res = await publicApi.get<Category[]>("/categories");
      console.log("dbCat", res.data);
      setCategories(res.data ?? []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleImageUpload = (file: File, variantIndex?: number) => {
    const reader = new FileReader();

    reader.onloadend = () => {
      const base64 = reader.result as string;

      if (variantIndex !== undefined) {
        const updated = [...variants];
        updated[variantIndex].image = base64;
        setVariants(updated);
      } else {
        setImage(base64);
      }
    };

    reader.readAsDataURL(file);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCategory(e.target.value);
  };

  const handleVariantChange = (
    index: number,
    field: keyof Variant,
    value: string | number,
  ) => {
    const updated = [...variants];
    updated[index][field] = value as never;
    setVariants(updated);
  };

  const addVariant = () => {
    setVariants([
      ...variants,
      { size: "", color: "", price: 0, stock: 0, sku: "" },
    ]);
  };

  const removeVariant = (index: number) => {
    const updated = variants.filter((_, i) => i !== index);
    setVariants(updated);
  };

  const resetForm = () => {
    setName("");
    setDescription("");
    setCategory("");
    setImage(null);

    if (mainImageRef.current) {
      mainImageRef.current.value = "";
    }

    setResetKey(Date.now());

    setVariants([
      {
        size: "",
        color: "",
        price: "",
        stock: "",
        sku: "",
        image: "",
      },
    ]);
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    try {
      const payload = {
        name,
        description,
        category,
        images: image ? [image] : [],
        variants,
      };

      console.log(payload);

      const res = await publicApi.post<AdminAPIRes>("/adminproducts", payload);
      toast.success("Product created successfully!");
      resetForm();
    } catch (error) {
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-5 w-full rounded-lg ring-1 ring-gray-200 p-8 shadow-lg"
      >
        <h2 className="text-2xl font-semibold mb-6">Create Product</h2>

        {/* Product Name */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Product Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-800 text-sm font-medium
            focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
          />
        </div>

        {/* Description */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Description
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-800 text-sm font-medium
            focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
          />
        </div>

        {/* Category */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            //onChange={handleCategoryChange}
            className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-blue-200 text-sm font-medium "
          >
            <option value="">Select Category</option>
            {categories.map((category) => (
              <option key={category.name} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Product Image */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Product Image
          </label>

          <input
            type="file"
            accept="image/*"
            ref={mainImageRef}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleImageUpload(file);
            }}
            className="block w-full text-sm text-gray-600
            file:mr-4 file:py-2 file:px-4
            file:rounded-lg file:border-0
            file:text-sm file:font-semibold
            file:bg-gray-900 file:text-white
            hover:file:bg-gray-700
            cursor-pointer border border-gray-300 rounded-lg"
          />

          {image && (
            <img src={image} className="w-20 h-20 object-cover mt-3 rounded" />
          )}
        </div>

        {/* Variants */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-800">Variants</h3>

          {variants.map((variant, index) => (
            <div
              key={index}
              className="border rounded-lg p-5 bg-gray-50 space-y-4"
            >
              <h4 className="font-medium text-gray-700">Variant {index + 1}</h4>

              {/* Size + Color */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Size
                  </label>
                  <select
                    value={variant.size}
                    onChange={(e) =>
                      handleVariantChange(index, "size", e.target.value)
                    }
                    className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-blue-200 text-sm font-medium "
                  >
                    <option value="">Select Size</option>
                    {sizeOptions.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Color
                  </label>
                  <select
                    value={variant.color}
                    onChange={(e) =>
                      handleVariantChange(index, "color", e.target.value)
                    }
                    className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-blue-200 text-sm font-medium"
                  >
                    <option value="">Select Color</option>
                    {colorOptions.map((color) => (
                      <option key={color} value={color}>
                        {color}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Price + Stock */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                      $
                    </span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={variant.price}
                      onChange={(e) =>
                        handleVariantChange(
                          index,
                          "price",
                          Number(e.target.value),
                        )
                      }
                      className="w-full border rounded-md pl-7 pr-3 py-2 focus:ring focus:ring-blue-200 text-sm font-medium"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Stock
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={variant.stock}
                    onChange={(e) =>
                      handleVariantChange(
                        index,
                        "stock",
                        Number(e.target.value),
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key === ".") {
                        e.preventDefault();
                      }
                    }}
                    className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-blue-200 text-sm font-medium"
                    placeholder="0"
                  />
                </div>
              </div>

              {/* SKU */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  SKU
                </label>
                <input
                  type="text"
                  value={variant.sku}
                  onChange={(e) =>
                    handleVariantChange(index, "sku", e.target.value)
                  }
                  className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-blue-200 text-sm font-medium"
                />
              </div>

              {/* Variant Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Variant Image
                </label>

                <input
                  type="file"
                  key={`variant-${index}-${resetKey}`}
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImageUpload(file, index);
                  }}
                  className="block w-full text-sm text-gray-600
          file:mr-4 file:py-2 file:px-4
          file:rounded-lg file:border-0
          file:text-sm file:font-semibold
          file:bg-gray-800 file:text-white
          hover:file:bg-gray-700
          cursor-pointer border border-gray-300 rounded-lg"
                />

                {variant.image && (
                  <img
                    src={variant.image}
                    className="w-16 h-16 mt-3 rounded object-cover"
                  />
                )}
              </div>

              {/* Remove Button */}
              <div className="flex  justify-center items-center">
                
                <button
                  type="button"
                  onClick={() => removeVariant(index)}
                  className="text-white text-sm font-medium hover:underline flex cursor-pointer bg-gray-800  px-4 py-2 rounded-md"
                >  <Trash2 className="text-white"></Trash2>                
                  Remove Variant 
                </button>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addVariant}
            className="bg-gray-800 text-white px-4 py-2 rounded-md"
          >
            Add Variant
          </button>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gray-800 text-white p-2 rounded-lg
          flex items-center justify-center active:scale-95"
        >
          Create Product
        </button>
      </form>
    </div>
  );
}
