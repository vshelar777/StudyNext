"use client";
import React from "react";
import { toast } from "react-toastify";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { categorySchema, CategoryFormInputs, AdminAPIRes } from "@/app/type";
import { publicApi } from "@/lib/api/publicApi";
import { da } from "zod/locales";
import { describe } from "zod/v4/core";
import { base64, size } from "zod";

const sizesOptions = ["XS", "S", "M", "L", "XL", "XXL"];

const CategoryForm = ({
  setCategoryForm,
}: {
  setCategoryForm: (data: CategoryFormInputs) => void;
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<CategoryFormInputs>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
      description: "",
      sizes: [],
      icon: undefined,
      slug : ""
    },
  });

  const selectedSizes = watch("sizes");

  const handleCategoryForm: SubmitHandler<CategoryFormInputs> = async (
    data,
  ) => {
    try {
      console.log("Submitted Data:", data);

      

      const payload = {
        name: data.name,
        description: data.description,
        sizes: data.sizes,
        icon: data.icon,
        //base64icon : data.icon,
        slug : data.slug
      };

      setCategoryForm(data);
      const res = await publicApi.post<AdminAPIRes>("/categories", payload);

      toast.success("Category created successfully!");

      reset(); // reset form after submit
    } catch (error) {
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <form
        onSubmit={handleSubmit(handleCategoryForm)}
        className="space-y-5 w-full max-w-md rounded-lg ring-1 ring-gray-200 p-8 shadow-lg"
      >
        <h2 className="text-2xl font-semibold mb-6">Create Category</h2>

        {/* Name */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Category Name
          </label>
          <input
            type="text"
            {...register("name")}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Category Description
          </label>
          <input
            type="text"
            {...register("description")}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">
              {errors.description.message}
            </p>
          )}
        </div>
        {/* Slug */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Category Slug
          </label>
          <input
            type="text"
            {...register("slug")}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:outline-none"
          />
          {errors.slug && (
            <p className="text-red-500 text-sm mt-1">
              {errors.slug.message}
            </p>
          )}
        </div>

        {/* Sizes Multi Select */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Category Sizes
          </label>
          <div className="flex gap-3 flex-wrap">
            {sizesOptions.map((size) => (
              <label
                key={size}
                className={`px-4 py-1 ring ring-gray-300 text-sm font-medium text-gray-700 rounded-md border cursor-pointer ${
                  selectedSizes?.includes(size)
                    ? "bg-gray-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                <input
                  type="checkbox"
                  value={size}
                  className="hidden"
                  checked={selectedSizes?.includes(size)}
                  onChange={(e) => {
                    const newSizes = e.target.checked
                      ? [...(selectedSizes || []), size]
                      : selectedSizes?.filter((s) => s !== size);

                    setValue("sizes", newSizes, {
                      shouldValidate: true,
                    });
                  }}
                />
                {size}
              </label>
            ))}
          </div>
          {errors.sizes && (
            <p className="text-red-500 text-sm mt-1">{errors.sizes.message}</p>
          )}
        </div>

        {/* File Upload */}
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">
            Category Icon :
          </label>
          {/* <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              setValue("icon", e.target.files?.[0], {
                shouldValidate: true,
              });
            }}
            className="block w-full text-sm text-gray-600
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-lg file:border-0
                        file:text-sm file:font-semibold
                        file:bg-gray-900 file:text-white
                        hover:file:bg-gray-700
                        cursor-pointer border border-gray-300 rounded-lg
                        focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
          /> */}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;

              const reader = new FileReader();

              reader.onloadend = () => {
                const base64 = reader.result as string;

                setValue("icon", base64, {
                  shouldValidate: true,
                });
              };

              reader.readAsDataURL(file);
            }}
            className="block w-full text-sm text-gray-600
              file:mr-4 file:py-2 file:px-4
              file:rounded-lg file:border-0
              file:text-sm file:font-semibold
              file:bg-gray-900 file:text-white
              hover:file:bg-gray-700
              cursor-pointer border border-gray-300 rounded-lg
              focus:outline-none focus:ring-2 focus:ring-gray-400 transition"
          />
          {errors.icon && (
            <p className="text-red-500 text-sm mt-1">
              {errors.icon.message as string}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gray-800 text-white p-2 rounded-lg cursor-pointer flex items-center justify-center active:scale-95"
        >
          Save Category
        </button>
      </form>
    </div>
  );
};

export default CategoryForm;
