import React, { useState } from 'react'
import { fetchChartData } from './api/coinGecko'
import Chart from './components/Chart'
const App = () => {

  const [chartData, setchartData] = useState()
 async function fetchChart(){
   await fetchChartData()
  }
  return (
    <main>

      <div className="chart_box">

        <h1>Bitcoin</h1>
      
      <Chart />

    
      </div>

     




    </main>
  )
}

export default App