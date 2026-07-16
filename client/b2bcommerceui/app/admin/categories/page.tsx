"use client";
import { publicApi } from "@/lib/api/publicApi";
import Link from "next/link";
import { useEffect, useState } from "react";

type Category = {
  name: string;
  description: string;
  sizes: string[];
  slug: string;
};

const categories: Category[] = [
  {
    name: "ALL",
    description: "ALL Category",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    slug: "all",
  },
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  const fetchCategories = async () => {
    try {
      const res = await publicApi.get<Category[]>("/categories");
      setCategories(res.data ?? []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Categories</h1>
        <Link
          href="/admin/category"
          className="bg-blue-600 text-white  px-4 py-2 rounded hover:bg-blue-700">
          Add New Category
        </Link>
      </div>
      <div className="grid grid-cols-4 gap-4 bg-gray-100 p-3 font-semibold">
        <div>Name</div>
        <div>Description</div>
        <div>Sizes</div>
        <div>Slug</div>
      </div>

      {categories.map((category) => (
        <div
          key={category.slug}
          className="grid grid-cols-4 gap-4 border-b p-3"
        >
          <div>{category.name}</div>
          <div>{category.description}</div>
          <div>{category.sizes.join(", ")}</div>
          <div>{category.slug}</div>
        </div>
      ))}
    </div>
  );
}
