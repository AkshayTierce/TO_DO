import EditTopicsform from '@/app/components/EditTopicsform'
import React from 'react'

const getTopic = async (id) => {
    try {
        const res = await fetch(`http://localhost:3000/api/topics/${id}`)
        const data = await res.json()
        return data
    } catch (error) {
        console.log(error)
    }
}
export default async function page({ params }) {
    const{ id } =  await params

    const data  = await getTopic(id)

    const { title, description } = data
  return (
    <EditTopicsform id={id} title={title} description={description} />
  )
}
