'use client'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

export default function page() {
   const [title, settitle] = useState('')
    const [desc, setdesc] = useState('')

    const router = useRouter()


    const handleSubmit = async(e) => {
      e.preventDefault()
      const res = await axios.post('/api/topics', { title, description: desc })
      settitle('')
      setdesc('')
      router.push('/')
    }
  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-3 mt-5'>
      <input onChange={(e) => settitle(e.target.value)} value={title} className='border px-3 py-2 rounded-md border-slate-500' type="text" placeholder="Topic Title" />
      <textarea onChange={(e) => setdesc(e.target.value)} value={desc} className='border px-3 py-2 rounded-md border-slate-500' placeholder="Topic Description"></textarea>
      <button type="submit" className='bg-blue-500 text-white py-2 px-5 rounded-md w-fit'>Add Topic</button>
    </form>
  )
}
