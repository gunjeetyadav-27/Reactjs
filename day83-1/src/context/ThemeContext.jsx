import React, { createContext, useState } from 'react'


export const ThemeContextData=createContext()


const ThemeContext = ({children}) => {

  const [theme, settheme] = useState('light')


  return (
    <div>
   
    <ThemeContextData.Provider value={{theme,settheme}}>
      {children}
    </ThemeContextData.Provider>
    </div>
  )
}

export default ThemeContext