import React, { useEffect, useState } from 'react'
import axios from 'axios'

async function getData(){
  const response = await axios.get("https://fakestoreapi.com/products")
  return response;
}
useEffect(()=>{
getData()
},[])
// let response= getData();
const Products = () => {

  const [products, setproducts] = useState([])
  return (
    <div>{console.log(response)}</div>
  )
}

export default Products