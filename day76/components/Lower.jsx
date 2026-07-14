import React from 'react'

const lower = (props) => {
  return (
    <div>
      <div className="details">
        <h1>{props.name}</h1>
        <h2>{props.role}</h2>
        <h3>{props.description}</h3>
      </div>

    </div>
  )
}

export default lower
