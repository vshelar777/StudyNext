import { Search } from 'lucide-react'
import React from 'react'

const SearchBar = () => {
  return (
    <div className='hidden sm:flex items-center rounded-md ring-1 ring-gray-200 px-2 py-1 gap-2 shadow-md'>
        <Search />
        <input id="search" className='text-sm outline-0' placeholder='Search...'></input>
    </div>
  )
}

export default SearchBar