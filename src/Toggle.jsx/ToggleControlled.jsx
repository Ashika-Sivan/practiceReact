// import React, { useState } from 'react'

// export default function ToggleControlled() {
//     const [checked,setChecked]=useState(false)

//     function handleChecked(){
//         setChecked(prev=>!prev)
//     }
//   return (
//     <div>
//         <input type="checkbox" checked={checked} onChange={()=>setChecked(prev=>!prev)} />
//         <button onClick={handleChecked}>check</button>
      
//     </div>
//   )
// }

///////////////////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function ToggleControlled() {
//       const data = {
//     India: ["Kochi", "Delhi", "Mumbai"],
//     USA: ["New York", "Los Angeles", "Chicago"],
//     UK: ["London", "Manchester", "Liverpool"]
//   };

//   const [country, setCountry] = useState("");
//   const [city, setCity] = useState("");




//   function handleCountryChange(e){
//     setCountry(e.target.value)
//     setCity('')//reset the city when the country change
//   }

//   return (
//     <div>
//         <select value={country} onChange={handleCountryChange}>
//             <option value="">select country</option>
//             {Object.keys(data).map((x)=>(
//                 <option value={x} key={x}>{x}</option>
//             ))}
//         </select>
//         <select value={city} onChange={(e)=>setCity(e.target.value)}>
//             <option value="">select city</option>
//             {data[country]?.map((t)=>(
//                 <option value={t} key={t}>{t}</option>

//             ))}

//         </select>
      
//     </div>
//   )
// }


///////////////////////////////////////
// import React, { useState } from 'react'

// export default function ToggleControlled() {
//     const [input,setInput]=useState('')
//     const [list,setList]=useState(['Apple','Orange','banana'])
//     const [message,setMessage]=useState('')

//     function handleList(){
//         if(!input)return 

//         if(!list.includes(input)){
//             setList(prev=>[...prev,input])
//             setInput('')
//         }else{
//               setMessage('data already existed')
              
//         }
//     }
//   return (
//     <div>
//         <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} />
//         <h3>{message}</h3>
//         <button onClick={handleList}>ok</button>
//         <ul>
//             {list.map((item,index)=>(
//                 <li key={index}>{item}</li>

//             ))}
//         </ul>

      
//     </div>
//   )
// }


///////////////////////////////////////////////////////////
// import React, { useEffect, useState } from 'react'

// export default function ToggleControlled() {
//     const [count,setCount]=useState(0)
//     const [isIncreasing,setIsIncreasing]=useState(true)

//     useEffect(()=>{
//         const timer=setInterval(()=>{
//             setCount((prev)=>(isIncreasing?prev+1:prev-1))
//         },1000)

//         return ()=>clearInterval(timer)
//     },[isIncreasing])
//   return (
//     <div>
//         <h1>{count}</h1>
//         <button onClick={()=>setIsIncreasing(true)}>+</button>
//         <button onClick={()=>setIsIncreasing(false)}>-</button>
      
//     </div>
//   )
// }



// import React, { useEffect, useState } from 'react'

// export default function ToggleControlled() {
//     const [count,setCount]=useState(0)
//     const [isIncreasing,setIncreasing]=useState(true)
//     useEffect(()=>{
//         const timer=setInterval(()=>{
//             setCount((prev)=>isIncreasing?prev+1:prev-1)
//         },1000)


//         return clearInterval(timer)
//     },[isIncreasing])
//   return (
//     <div>
//         <h1>{count}</h1>
//         <button onClick={()=>setIncreasing(true)}>inc</button>
//         <button onClick={()=>setIncreasing(false)}>dec</button>
      
//     </div>
//   )
// }
