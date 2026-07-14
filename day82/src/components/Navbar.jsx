import React from 'react'

const Navbar = (props) => {

  return (
    <div className='navbar'>
      <h1>this is navbar</h1>
      {props.children}
    </div>
  )
}

export default Navbar
