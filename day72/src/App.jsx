import React from 'react'
import Men from '../components/men'
import Women from '../components/women'
const App = () => {


  const users = [
  {
    name: "Rahul",
    age: 22,
    gender: "Male",
  },
  {
    name: "Priya",
    age: 20,
    gender: "Female",
  },
  {
    name: "Aman 5",
    age: 5,
    gender: "Male",
  },
  {
    name: "Neha",
    age: 21,
    gender: "Female",
  },
  {
    name: "Rohit",
    age: 23,
    gender: "Male",
  },
];

// export default users; // (optional if using in React)

  return (
    <div>
     
     {users.map(function(elem){
      return elem.gender=="Male"? elem.age > 10 ?<Men name={elem.name}/>: <Women name={elem.name}/> :<Women name={elem.name}/>
     })}
      
      
      </div>
  )
}

export default App

// import React from 'react'


// const App = () => {

//    function buttonclick() {
//     console.log('button clicked')
    
//   }
//   return (
//     <div>
//       <button
//       onClick={buttonclick}
//       >click me</button>
      
//     </div>
//   )
// }

// export default App
