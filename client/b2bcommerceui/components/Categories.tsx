"use client"
import { publicApi } from "@/lib/api/publicApi";
import {
  Footprints,
  Glasses,
  Briefcase,
  Shirt,
  ShoppingBasket,
  Hand,
  Venus,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

// const categories = [
//   {
//     name: "All",
//     icon: <ShoppingBasket className="w-4 h-4" />,
//     slug: "all",
//   },
//   {
//     name: "T-shirts",
//     icon: <Shirt className="w-4 h-4" />,
//     slug: "t-shirts",
//   },
//   {
//     name: "Shoes",
//     icon: <Footprints className="w-4 h-4" />,
//     slug: "shoes",
//   },
//   {
//     name: "Accessories",
//     icon: <Glasses className="w-4 h-4" />,
//     slug: "accessories",
//   },
//   {
//     name: "Bags",
//     icon: <Briefcase className="w-4 h-4" />,
//     slug: "bags",
//   },
//   {
//     name: "Dresses",
//     icon: <Venus className="w-4 h-4" />,
//     slug: "dresses",
//   },
//   {
//     name: "Jackets",
//     icon: <Shirt className="w-4 h-4" />,
//     slug: "jackets",
//   },
//   {
//     name: "Gloves",
//     icon: <Hand className="w-4 h-4" />,
//     slug: "gloves",
//   },
// ];

type Category={
  name:string,
    icon: string,
    slug: string,
}


const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([])
    const searchparams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const selectedCategory = searchparams.get("category");
    console.log(selectedCategory);

const fetchCategories = async () => {
    try {
      const res = await publicApi.get<Category[]>("/categories");
      console.log("dbCat", res.data)
      setCategories(res.data ?? []);
    } catch (error) {
      console.error(error);
    } 
  };

  useEffect(() => {
    fetchCategories();
  }, []);
    

    const handlechange = ( value:string | null) => {
        const params = new URLSearchParams(searchparams);
        params.set("category",value || "all")
        router.push(`${pathname}?${params.toString()}`,{scroll : false})
    }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 xl:grid-cols-8 gap-2
    bg-gray-200 p-2 rounded-lg mb-4 text-sm ">
{ categories.map((category) => (
    <div className={`flex items-center justify-center gap-2 cursor-pointer px-2 py-1 rounded-md ring-gray-400 ring-1
    ${ category.slug === selectedCategory ? "bg-white" : "text-gray-500"  }`} 
     key={category.name} onClick={() => handlechange(category.slug)}
     >
        <img src={category.icon} alt={category.slug} className="w-6 rounded-lg" /> {category.name}
        
    </div>
))}
    </div>
  )
}

export default Categories