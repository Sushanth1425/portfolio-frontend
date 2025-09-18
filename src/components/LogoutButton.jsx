import React, { useEffect } from 'react'
import { useNavigate } from "react-router-dom";


const LogoutButton = () => {
  const navigate = useNavigate();

  useEffect(()=>{
    localStorage.removeItem('jwtToken')
    navigate("/admin/login");
  }, [navigate])

  return (
    <div>LogoutButton</div>
  )
}

export default LogoutButton