import React, { useEffect, useState } from 'react'
import api from '../utils/api'

const EditRoles = () => {
  const [roles, setRoles]= useState([])
  const [newRole, setNewRole]= useState('')

  useEffect(()=>{
    const fetchRoles= async()=>{
      try{
        const res= await api.get('/display/roles')
        setRoles(res.data)
      }
      catch(err){
        console.error('Error in fetching roles', err)
      }
    }
    fetchRoles()
  }, [])


  const addRole= async(e)=>{
    e.preventDefault()
    try{
      await api.post('/admin/roles', {title: newRole}, {withCredentials: true})
      setNewRole("")
      const res= await api.get('/display/roles')
      setRoles(res.data)
    }
    catch(err){
      console.error('Error in adding roles', err)
    }
  }

  const deleteRole= async(id)=>{
    try{
      await api.post(`/admin/roles/${id}`, {withCredentials: true})
      fetchRoles()
    }
    catch(err){
      console.error('Error in deleting roles', err)
    }
  }

  return (
    <div className='p-6'>
      <h2 className='font-bold text-2xl mb-4'>Edit Roles</h2>
      <form onSubmit={addRole}>
        <input type="text" value={newRole} onChange={(e)=> setNewRole(e.target.value)} placeholder='Enter a new role' className='flex-1 border p-2 rounded' />
        <button type='submit' className='px-4 py-2 bg-blue-600 text-white rounded'>Add</button>
      </form>
      <ul className='space-y-2'>
        {roles.map(role=>(
          <li key={role._id} className="flex justify-between items-center border p-2 rounded">
            <span>{role.title} </span>
            <button onClick={()=>deleteRole(role._id)} className='bg-red-400 text-white hover:bg-red-600 active:bg-red-700 '>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default EditRoles