import React, { useEffect, useState } from 'react'
import api from '../utils/api';

const EditProfilePic = () => {
  const [url, setUrl] = useState("");
  const [current, setCurrent] = useState("");

  useEffect(()=>{
    const fetchPic= async()=>{
      try{
        const res= await api.get('/display/profile-pic')
        if (res.data?.url) setCurrent(res.data.url)
      }
      catch(err){
        console.error("Error in fetching the Profile Picture", err)
      }
    }
    fetchPic()
  }, [])

  const handleSubmit= async(e)=>{
    e.preventDefault()
    if (!url.trim()) return;
    try {
      await api.post('/admin/profile-pic', {url}, {withCredentials: true})
      setCurrent(url)
      setUrl('')
    } 
    catch (err) {
      console.error("Error updating profile pic", err);  
    }
  }

  return (
    <div className='p-6'>
      <h2 className="font-bold text-2xl mb-4">Edit Profile Picture</h2>
      {current && (
        <div></div>
      )}
      <form onSubmit={handleSubmit}>
        <input type="text" value={url} placeholder='Enter new image URL' className='flex-1 border p-2 rounded' onChange={e=> setUrl(e.target.value)} />
        <button type='submit' className='px-4 py-2 bg-blue-600 text-white rounded-2xl'>Save</button>
      </form>
    </div>
  )
}

export default EditProfilePic