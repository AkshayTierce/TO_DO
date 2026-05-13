'use client'
import React from 'react'
import { HiOutlineTrash } from 'react-icons/hi'

export default function RemoveBtn({ id }) {

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this topic?");
    if (!confirmDelete) {
      return; // Exit if the user cancels the deletion
    }

    try {
      await fetch(`/api/topics?id=${id}`, {
        method: 'DELETE',
      });
      window.location.reload(); // Refresh the page after deletion
    } catch (error) {
      console.error("Error deleting topic:", error);
    }
  }

  return (
    <button onClick={handleDelete} className='text-red-500 hover:text-red-700 duration-200 transition-all'>
      <HiOutlineTrash size={24} />
    </button>
  )
}
