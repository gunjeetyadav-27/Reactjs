import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [products, setproducts] = useState([])


  async function getData() {
    const data = await axios.get('https://fakestoreapi.com/products')
    setproducts(data.data)
  }

  useEffect(function () {
    getData()
  }, [])

  return (
    <div className='cards'>
    
    {products.map((elem)=>{
      return <a target='_blank' key={idx} className='card' href='/product'>
    
        <img src={elem.image} alt="" />
        <h1>{elem.title}</h1>
      
      </a>
    })}

    </div>
  )
}

export default App