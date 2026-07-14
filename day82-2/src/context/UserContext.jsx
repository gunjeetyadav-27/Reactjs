import React, { createContext } from 'react'


 export const userDataContext= createContext();

const userContext = ({children}) => {
   const user=['sarthak','gunjeet']
  return (
    <div>
     <userDataContext.Provider value={user}>
      {children}
     </userDataContext.Provider>

    </div>
  )
}

export default userContext
