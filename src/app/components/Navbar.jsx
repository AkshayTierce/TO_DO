import Link from 'next/link'
import React from 'react'

export default function Navbar() {

   

  return (
    <nav className='flex justify-between items-center bg-slate-800 p-8 py-3'>
        <Link className='text-white font-bold' href={'/'}>Akshay Coding</Link>
        <Link className='bg-white text-black font-bold py-2 px-4 rounded-md' href={'/addtopic'}>Add Topic</Link>
    </nav>
  )
}
