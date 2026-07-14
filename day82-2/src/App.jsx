import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Sections from './components/Sections'

const App = () => {
  return (
    <div>
      <Navbar><h1>hi my name is gunjeet</h1></Navbar>
      <Sections>
        <h1>thi is section ka children 1</h1>
        <h1>this is section ka children 2</h1>
      </Sections>
      <Footer></Footer>


    </div>
  )
}

export default App
