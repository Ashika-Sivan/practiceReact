// import React, { useEffect, useState } from 'react'

// export default function FetchNewApi() {
//     const [users,setUsers]=useState([])
//     const [loading,setLoading]=useState(true)

//     useEffect(()=>{
//         fetch("https://jsonplaceholder.typicode.com/users")
//         .then((res)=>res.json())
//         .then((data)=>{
//             setUsers(data)
//             setLoading(false)
//         })
//         .catch((err)=>{
//             console.error('error happend');
//             setLoading(false)
            
//         })
//     },[])
//   return (
//     <div>
//         <h1>user list</h1>
//         {users.map((x)=>{
//             return <p key='id'>{x.name}</p>
//         })}

      
//     </div>
//   )
// }
//////////////////////////////////////////////
// import React, { useEffect, useState } from 'react'

// export default function FetchNewApi() {
//     const [timer,setTimer]=useState(0)
//     const [running,setRunning]=useState(false)


//     useEffect(()=>{
//         let timer;
//         if(running){
//             timer=setInterval(()=>{
//                 setTimer((prev)=>prev+1)
//             },1000)
//         }
//         return ()=>clearInterval(timer)
//     },[running])
//   return (
//     <div>
//         <h1>{timer}</h1>
//         <button onClick={()=>setRunning(true)}>start</button>
//         <button onClick={()=>setRunning(false)}>stop</button>

      
//     </div>
//   )
// }
