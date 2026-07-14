// import React, { useState } from 'react'



// const App = () => {

//   const [num, setnum] = useState(0)

//   return (
//     <div>
// <h1>{num}</h1>
//       <button
//       onClick={()=>{
//          setnum(num+1)
//       }
       

//       }>Click me to increase</button>

//       <button
      
//       onClick={()=>{
//         setnum(num-1)
//       }}>Click me to decrease</button>
//           <button
      
//       onClick={()=>{
//         setnum(num+5)
//       }}>Click me to jump by 5</button>
      

//           <button
      
//       onClick={()=>{
//         setnum(num-5)
//       }}>Click me to decrease by 5</button>
      


//     </div>
//   )
// }

// export default App



// import React, { useState } from 'react'


// const App = () => {
//   const user=['guje','sf','hgrf','rfhf'];
//   const [num, setnum] = useState(0)
//   return (
//   <div>
//     <h1>{user[num]}</h1>

//   <button  onClick={()=>{
//     if(num<user.length-1){
//       setnum(num+1)
//     }
//   }}   ></button>
    
//     </div>
//   )
// }

// export default App


// import React, { useState } from 'react'

// const App = () => {
// const [marks, setmarks] = useState([55,25,45,65,21,16])


//   function graceStudent() {
//     const newmarks = marks.map(function (elem) {
//       return elem+5;
//     });

//     setmarks(newmarks);
//   }

//   return (
//     <div>

//         <div>
//       {marks.map(function (elem, idx) {
//         return <h1 key={idx}>Student {idx + 1} = {elem} ({ elem>33?'Pass':'Fail'})</h1>;
//       })}
//     </div>
     
//       <button 
//       onClick={graceStudent}>click</button>

       
//     </div>
//   );
// };

// export default App;
 
// import React, { useState } from 'react'
// import Washroom from '../components/Washroom'



// const App = () => {
//   const [gender, setgender] = useState('Male')

//   function changeGender(){
//     if (gender=='Male'){
//       setgender('Female')

//     }
//     else if(gender=='Female'){
//       setgender('Other')
//     }
//     else{
//       setgender('Male')
//     }
//   }


//   return (

//     <div>

//       <h1>{gender}</h1>
//       <button
//       onClick={changeGender}
      
//       >click me</button>
      
//       <Washroom  user={gender} />


//     </div>

  
//   )
// }

// export default App


import React, { useState } from 'react'

const App = () => {
  const [marks, setmarks] = useState([55,66,75,12,10,3,95]);
    function graceStudent(){

     const newMarks =marks.map((elem)=>{
      if(elem>95){
        return elem;

      }
        return elem+5;
      })

        setmarks(newMarks)
    }
  return (
    

    
    <div>
      

    {marks.map((key,idx)=>{
     return <h1>student {idx}:{key}</h1>
    })}

    <button
    onClick={graceStudent
      
    }>click me</button>


      
    </div>
  )
}

export default App
