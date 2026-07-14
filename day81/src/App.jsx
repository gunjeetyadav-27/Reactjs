import React, { useState } from 'react'
import Navbar from './components/Navbar'

const App = () => {
  const [Theme, setTheme] = useState('Green')

  function changeTheme(newTheme){

     setTheme(newTheme)

  }
  return (
    <div>
      <h1>Here the theme is {Theme}</h1>
      <Navbar changeTheme={changeTheme} />
    </div>
  )
}

export default App


// this is the method of transferring data from bottom to top side
