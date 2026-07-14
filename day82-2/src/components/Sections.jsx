import React from 'react'

const Sections = (props) => {
  console.log(props.children)

  return (
    <div className='sections'>
     <h1>All sections</h1>
     {props.children[0]}
     {props.children[1]}
    </div>
  )
}

export default Sections
