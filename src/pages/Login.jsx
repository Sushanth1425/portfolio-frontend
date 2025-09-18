import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'

const Login = () => {

  const [name, setName]= useState('')
  const [password, setPassword]= useState('')
  const [loading, setLoading]= useState(false)
  const [error, setError]= useState(null)
  const navigate= useNavigate()


  const handleSubmit= async (e)=>{
    e.preventDefault();
    setError(null)

    if (!name.trim() || !password) {
      setError("All fields are required!!")
      return
    }

    setLoading(true)
    try{
      const res= await api.post('/admin/login', {name: name.trim(), password}, {withCredentials: true})
      if (res.status == 200) navigate('/admin/dashboard')
      else setError('Login Failed! Try again!!')
    }
    catch(err){
      if (err.response?.data?.msg) setError(err.response.data.msg);
      else if (err.response?.data?.error) setError(err.response.data.error);
      else setError("Server error — try again.")
      console.error(`Login error: ${err}`)
    }
    finally{
      setLoading(false)
    }
  }

  return (
    <div>
      {
        error && (
          <div>{error}</div>
        )        
      }
      <h1 className="font-bold text-4xl p-5">Login</h1>
      <form action="" onSubmit={handleSubmit}>
        <input type="text" name='name' className='border-1' placeholder='Name' onChange={(e)=>setName(e.target.value)} value={name} />
        <input type="password" name='password' className='border-1' placeholder='Password' onChange={(e)=>setPassword(e.target.value)} value={password} />
        <button className='border-1'>{loading ? "Logging in…" : "Login"}</button>
      </form>
    </div>
  )
}

export default Login