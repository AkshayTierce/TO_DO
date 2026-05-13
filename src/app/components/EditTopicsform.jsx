'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function EditTopicsform({ id, title, description }) {
    const [newtitle, setnewtitle] = useState(title)
    const [newdesc, setnewdesc] = useState(description)
    const router = useRouter()
    const handleSubmit = async(e) => {
        e.preventDefault()
        try {
            const res = await fetch(`/api/topics/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title: newtitle, description: newdesc })
            })
            const data = await res.json()
            router.push('/')
            
        } catch (error) {
            console.log(error)
        }
    }

  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-3 mt-5'>
      <input onChange={(e) => setnewtitle(e.target.value)} value={newtitle} className='border px-3 py-2 rounded-md border-slate-500' type="text" placeholder="Topic Title" />
      <textarea onChange={(e) => setnewdesc(e.target.value)} value={newdesc} className='border px-3 py-2 rounded-md border-slate-500' placeholder="Topic Description"></textarea>
      <button type="submit" className='bg-blue-500 text-white py-2 px-5 rounded-md w-fit'>Update Topic</button>
    </form>
  )
}
