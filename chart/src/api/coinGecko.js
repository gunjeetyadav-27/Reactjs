import axios from "axios";

const Base_URL="https://api.coingecko.com/api/v3/";


export const fetchChartData=async()=>{
  const response =await axios.get(
    `${Base_URL}coins/bitcoin/market_chart?vs_currency=usd&days=7`
  )
  console.log(response.data)
  return response.data
}