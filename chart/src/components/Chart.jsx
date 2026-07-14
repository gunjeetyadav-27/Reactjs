import React, { useEffect } from 'react'
import { fetchChartData } from '../api/coinGecko'
import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";


const Chart = () => {

  const [data, setdata] = useState([])
  async function fetchData() {
    const res = await fetchChartData()
    console.log(res)

    const formatted = res.prices.map((item) => ({
      date: new Date(item[0]).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
      price: Number(item[1].toFixed(0)), // 🔥 decimal hata diye
    }));

    setdata(formatted)
    console.log(formatted)
  }

  useEffect(() => {
    fetchData()
  }, [])
  return (
    <div className="Chart" style={{ width: 500, height: 350 }}>

      <ResponsiveContainer>
        <LineChart data={data}>

          <CartesianGrid stroke="#222" />

          <XAxis
            dataKey="date"
            tick={{ fontSize: 12, fill: "#aaa" }}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
          />

<YAxis
  domain={["dataMin - 1000", "dataMax + 1000"]}
  tickFormatter={(value) =>
    `$${value.toLocaleString("en-US")}`
  }
/>


          <Tooltip
            formatter={(value) => [
              new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }).format(value),
              "Price",
            ]}
          />

          <Line
            type="monotone"
            dataKey="price"
            stroke="#00ffcc"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>



    </div>
  )
}

export default Chart