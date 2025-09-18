import React, { useEffect, useState } from 'react'
import api from '../utils/api'

const ResumeButton = () => {
  const [resume, setResume]= useState(null)

  useEffect(()=>{
    api.get('/display/resume')
    .then(res=> setResume(res.data))
    .catch(console.error)
  }, [])

  if (!resume) return null

  return (
    <a href={resume.link} target='_blank' rel='noreferrer' className='px-6 py-3 bg-green-600 text-white font-medium rounded-lg shadow hover:bg-green-700 transition'>View Resume</a>
  )
}

export default ResumeButton