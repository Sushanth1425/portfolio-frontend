import React, { useEffect, useState } from 'react'
import api from '../utils/api'

const EditResume = () => {
  const [resume, setResume]= useState(null)
  const [newLink, setNewLink]= useState('')

  useEffect(()=>{ fetchResume()}, [])

  const fetchResume= async()=>{
    try{
      const res= await api.get('/display/resume')
      setResume(res.data)
    }
    catch(err){
      console.error(err)
    }
  }

  const handleUpload= async(e)=>{
    e.preventDefault()
    try{
      await api.post('/admin/resume', {link: newLink}, {withCredentials: true})
      setNewLink('')
      fetchResume()
    }
    catch(err){
      console.error(err)
    }
  }

  return (
    <div className='p-10'>
      <h2 className='font-bold text-4xl'>Edit Resume</h2>
      <form onSubmit={handleUpload} className='flex gap-2' action="">
        <input type="url" placeholder='Resume Link' value={newLink} onChange={(e)=>setNewLink(e.target.value)} className='border px-3 py-2 rounded-2xl' />
        <button type='submit' className='px-4 py-2 bg-blue-600 text-white rounded'>Upload</button>
      </form>
      
      {resume && (
        <div className='mt-6'>
          <p>Current Resume: <a href={resume.link} target='_blank' className='text-blue-600 '>View</a></p>
        </div>
      )}
    </div>
  )
}

export default EditResume