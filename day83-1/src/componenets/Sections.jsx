import React, { useContext, useState } from 'react'
import { ThemeContextData } from '../context/ThemeContext'


const Sections = () => {



const data=useContext(ThemeContextData)

  function changeTheme(){
    if(data.theme==='light'){
     data. settheme('dark')
    }
    else data.settheme('light')
  }
  return (
    <div className='sec'>
      <h1>Section 1</h1>
      <h1>Section 2</h1>
      <button onClick={changeTheme}> Click</button>
      <h1>{data.theme}</h1>
      
    </div>
  )
}

export default Sections
