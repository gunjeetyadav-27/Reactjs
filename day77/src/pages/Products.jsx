import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from '../components/card'
const App = () => {
  const [alldata, setalldata] = useState([])

  async function getdata() {
    let response = await axios.get('https://fakestoreapi.com/products')
    console.log(response.data)
    setalldata(response.data)

  }
  useEffect(()=>{
    getdata()
    //kyuki setalldata krte hu dubara render hota pura code at the time of state management toh pura code firse load hota hai toh code ko ek baar chalane ke liye we useEffect
  },[])

  return (
    <div>


      <button onClick={getdata}>Click Me</button>

      <div className='cards'>
        {alldata.map((elem, idx) => {
          return <Card
            key={idx}
            category={elem.category}
            description={elem.description}
            image={elem.image}
            title={elem.title}
          />

        }
        )
        }
      </div>

    </div>
  )
}

export default App
