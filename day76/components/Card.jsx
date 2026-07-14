import React from 'react'
import Upper from './upper'
import Lower from './lower'

const card = (props) => {
  return (
    <div className='card'>


      <Upper url={props.url}/>
      <Lower name={props.name} role={props.role} description={props.description}/>



    </div>
  )
}

export default card
