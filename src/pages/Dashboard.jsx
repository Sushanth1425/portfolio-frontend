import React from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const navigate= useNavigate()

  return (
    <div className='p-10'>
      <h1 className='font-bold text-4xl'>Admin Dashboard</h1>
      <div className='flex flex-col align-middle justify-center items-center' >
        <button onClick={()=>navigate('/dashboard/edit-bio')}> Edit Bio </button>
        <button onClick={()=>navigate('/dashboard/edit-profile-pic')}> Edit Profile Pic </button>
        <button onClick={()=>navigate('/dashboard/edit-roles')}> Edit Roles </button>
        <button onClick={()=>navigate('/dashboard/edit-skills')}> Edit Skills </button>
        <button onClick={()=>navigate('/dashboard/edit-resume')}> Edit Resume </button>
        <button onClick={()=>navigate('/dashboard/edit-projects')}> Edit Projects </button>
        <button onClick={()=>navigate('/dashboard/edit-top-projects')}> Edit Top-Projects </button>
        <button onClick={()=> navigate('/dashboard/edit-experience')}> Edit Experience </button>
        <button onClick={()=> navigate('/dashboard/edit-education')}> Edit Education </button>
        <button onClick={()=> navigate('/dashboard/edit-certificates')}> Edit Certificates </button>
        <button onClick={()=> navigate('/dashboard/edit-contact')}> Edit Contact </button>

        <button onClick={()=>navigate('/dashboard/view-comments')}> view all comments </button>
        <button onClick={()=>navigate('/logout')}> logout </button>

      </div>
    </div>
  )
}

export default Dashboard