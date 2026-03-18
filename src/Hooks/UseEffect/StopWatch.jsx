// import React, { useEffect, useState } from 'react'

// export default function StopWatch() {

//     const [time,setTime]=useState(0)
//     const [running,setRunning]=useState(false)



//     useEffect(()=>{
//         let timer;
//         if(running){
//             timer=setInterval(()=>{
//                 setTime((prev)=>prev+1)
//             },1000)
//         }
//         return ()=>clearInterval(timer)
//     },[running])
//   return (
//     <div>
//       <h1>Stop watch</h1>
//       <h3>{time}</h3>
//       <button onClick={()=>setRunning(true)}>start</button>
//       <button onClick={()=>setRunning(false)}>stop</button>
//     </div>
//   )
// }

// import React, { useEffect, useState } from 'react'

// export default function StopWatch() {
//     const [time,setTime]=useState(0)
//     const [running,setRunning]=useState(false)
//     useEffect(()=>{
//         let timer;
//         if(running){
//             timer=setInterval(()=>{
//                 setTime((val)=>val+1)
//             },1000)
//         }
//         return ()=>{
//             clearInterval(timer)
//         }

//     },[running])
//   return (
//     <div>
//         <h1>{time}</h1>
//         <button onClick={setRunning(true)}>+</button>
//         <button onClick={setRunning(false)}>+</button>

      
//     </div>
//   )
// }

