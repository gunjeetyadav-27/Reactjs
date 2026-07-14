import React from 'react'
import Home from './components/Home'
import Test from './components/Test'
import { Routes, Route, BrowserRouter } from "react-router-dom"
import Products from './components/Products'
import ProductsDetails from './components/ProductsDetails'
const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/products' element={<Products />}></Route>
        <Route path='/products/:id' element={<Products />}></Route>
      </Routes>
    </div>
  )
}

export default App