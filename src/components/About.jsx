import React, { useState, useEffect } from 'react'
import api from '../utils/api'


const About = () => {
  const [bio, setBio]= useState('')

  useEffect(()=>{
    fetchBio()
  }, [])

  const fetchBio= async()=>{
    try {
      const res= await api.get('/display/about')
      setBio(res.data?.bio || "")     
    } 
    catch (err) {
      console.error("Error fetching Bio", err);
    }
  }
  return <div> {bio} </div>
  
}

export default About