"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";

const Filter = () => {
  const searchparams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const handlefilter = ( value:string) => {
        const params = new URLSearchParams(searchparams);
        params.set("sort",value)
        router.push(`${pathname}?${params.toString()}`,{scroll : false})
    }

  return <div className="flex items-center justify-end gap-2 text-sm text-gray-500 my-6">
    <span>Sort By</span>
    <select className="ring-1 ring-gray-200 shadow-md p-1 rounded-sm"
    onChange={(e) =>handlefilter(e.target.value)}    >
        <option value="newest" >Newest</option>
        <option value="oldest" >Oldeset</option>
        <option value="asc" >Price High to Low</option>
        <option value="desc" >Price Low to High</option>
    </select>
  </div>;
};

export default Filter;
