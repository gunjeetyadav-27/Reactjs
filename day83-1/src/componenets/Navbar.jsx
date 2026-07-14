import React, { useContext, useState } from 'react'
import { ThemeContextData } from '../context/ThemeContext'

const Navbar = () => {
  
  const data=useContext(ThemeContextData)
  return (
    <div className='nav'>

      <h1>This is nav and {data.theme}</h1>
      
    </div>
  )
}

export default Navbar
