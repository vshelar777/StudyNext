import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <div className='mt-16 flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between md:gap-0 bg-gray-800 rounded-lg p-8'>
        <div className='flex flex-col items-center gap-4 md:items-start'>
            <Link href="./" className='flex items-center' >
            <Image src="/logo.png" alt="B2B Commerce" width={6} height={6} className="w-6 h-6 md:w-9 h-9" />
            <p className='text-md font-medium text-white'>B2B Commerce</p>
            </Link>
            <p className='text-gray-400 text-sm'>@2026 B2B Commerce </p>
            <p className='text-gray-400 text-sm'>All Right Reserverd</p>
        </div>
        <div className='flex flex-col items-center gap-4 text-sm text-gray-400  md:items-start'>
            <p className='text-amber-50 text-sm'> Links</p>
            <Link href="./">HomePage</Link>
            <Link href="./">Contact</Link>
            <Link href="./">Terms of Services</Link>
            <Link href="./">Privacy Policy</Link>
        </div>
        <div className='flex flex-col items-center gap-4 text-sm text-gray-400  md:items-start'>
            <p className='text-amber-50 text-sm'> Links</p>
            <Link href="./">HomePage</Link>
            <Link href="./">Contact</Link>
            <Link href="./">Terms of Services</Link>
            <Link href="./">Privacy Policy</Link>
        </div>
        <div className='flex flex-col items-center gap-4 text-sm text-gray-400  md:items-start'>
            <p className='text-amber-50 text-sm'> Links</p>
            <Link href="./">HomePage</Link>
            <Link href="./">Contact</Link>
            <Link href="./">Terms of Services</Link>
            <Link href="./">Privacy Policy</Link>
        </div>
    </div>
  )
}

export default Footer