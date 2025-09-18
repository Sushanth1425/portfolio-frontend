import React, { useState, useEffect } from 'react'
import api from '../utils/api'

const EditAbout = () => {
  const [bio, setBio]= useState('')
  const [id, setId]= useState(null)

  useEffect(()=>{
    fetchBio()
  }, [])

  const fetchBio= async()=>{
    try {
      const res= await api.get('/display/about')
      if (res.data){
        setBio(res.data.bio)      
        setId(res.data._id)
      }
    } 
    catch (err) {
      console.error("Error fetching Bio", err);
    }
  }

  const handleSubmit= async(e)=> {
    e.preventDefault()
    try{
      if (id) await api.put(`/admin/about/${id}`, {bio}, {withCredentials: true})
      else await api.post(`/admin/about`, {bio}, {withCredentials: true})
    }
    catch(err){
      console.error("Error updating bio", err);
    }
  }

  return (
    <div className='p-6'>
      <h2 className="font-bold text-2xl mb-4">Edit Bio</h2>
      <form onSubmit={handleSubmit}>
        <textarea className="w-full border p-2 rounded" rows={6} value={bio} onChange={(e)=>setBio(e.target.value)} placeholder='Enter a bio to update'></textarea>
        <button className='mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-400 active:bg-blue-300 text-white rounded' type='submit'>Save</button>
      </form>
    </div>
  )
}

export default EditAbout