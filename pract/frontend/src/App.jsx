import React, { useState } from 'react'

const App = () => {
  const [text, settext] = useState()
  return (
    <div>
      <form action="">
        <input type="text" value={text} onChange={(e)=>{console.log(e)}} />
      </form>
    </div>
  )
}

export default App