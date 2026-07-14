import React, { useContext } from 'react'
import { userDataContext } from '../context/userContext'

const Navbar = (props) => {
const data =useContext(userDataContext)
  return (
    <div className='navbar'>
      <h1>this is navbar for {data[0]} and {data[1]}</h1>
      {props.children}
    </div>
  )
}

export default Navbar
