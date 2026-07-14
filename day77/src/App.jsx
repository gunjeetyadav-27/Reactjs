import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'


const App = () => {
  return (
    <div>



      <Routes>
    
        <Route path='/' element={<Home />}></Route>
        <Route path='/products' element={<Products />}></Route>


      </Routes>

    </div>
  )
}


export default App