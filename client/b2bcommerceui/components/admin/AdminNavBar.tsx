import Link from 'next/link'
import React from 'react'

const AdminNavBar = () => {
  return (
    <div className='flex items-center gap-4 ml-6'>
        <Link href="/admin/categories" className='mr-4 text-gray-700 hover:text-gray-900'>Categories</Link>
        <Link href="/admin/products" className='mr-4 text-gray-700 hover:text-gray-900'>Products</Link>
    </div>
  )
}

export default AdminNavBar