import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate =useNavigate()
  return (
    <div className='home'>
      <h1>THIS IS HOME PAGE</h1>
      <button onClick={()=>{
        navigate('/products')
      }}>Show Products</button>
    </div>
  )
}

export default Home