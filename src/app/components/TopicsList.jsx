'use client'
import React, { useEffect, useState } from 'react'
import RemoveBtn from './RemoveBtn'
import Link from 'next/link'
import { HiPencilAlt } from 'react-icons/hi'
import axios from 'axios'

export default function TopicsList() {
    const [topic, setTopic] = useState([])

    const getTopics = async () => {
        try {
            const res = await axios.get('/api/topics')
            const data = await res.data
            setTopic(data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getTopics()
    }, [])

    return (
        <>
            
                {
                    topic.map((item) => (
                        <div key={item._id} className='p-4 border border-slate-300 flex gap-5 justify-between mt-4 rounded-md '>
                        <div >
                            <h2 className='text-xl font-bold'>{item.title}</h2>
                            <p>{item.description}</p>
                        </div>
                        <div className='flex gap-2 items-start'>
                    <RemoveBtn id={item._id}/>
                    <Link href={`/edit/${item._id}`}>
                        <HiPencilAlt size={24} />
                    </Link>
                </div>
            </div>
                    ))
                }
                
        </>
    )
}
