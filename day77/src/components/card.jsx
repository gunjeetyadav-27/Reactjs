import React from 'react'

const card = (value) => {
  let num1=Math.floor(Math.random()*256);
    let num2=Math.floor(Math.random()*256);
      let num3=Math.floor(Math.random()*256);

  return (
    
    <div className='card'
         style={{backgroundColor:`rgb(${num1},${num2},${num3})`}}
    
    >

      <div className="image">
        <img src={value.image} alt="" />
      </div>
      <div className="details">
        <h1>{value.category}</h1>
        <h2>{value.title}</h2>
        <h3>{value.description}</h3>
      </div>

    

    </div>
  )
}

export default card
