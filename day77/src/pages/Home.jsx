import React from 'react'
import { Navigate } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate=useNavigate()

  return (
    <div className='home'>

<button onClick={()=>{navigate('/products')}}>Go to Products</button>

    </div>
  )
}

export default Home