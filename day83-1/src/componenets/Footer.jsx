import React, { useContext, useState } from 'react'
import { ThemeContextData } from '../context/ThemeContext'


const Footer = () => {
  
  const data=useContext(ThemeContextData)
  return (
    <div className='foot'>
      <h1>This is footer and {data.theme}</h1>
      
    </div>
  )
}

export default Footer
