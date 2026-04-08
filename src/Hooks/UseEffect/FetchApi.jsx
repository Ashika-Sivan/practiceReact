// import React, { useEffect, useState } from 'react'

// export default function FetchApi() {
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
//             console.error('error found',err);
//             setLoading(false)
            
//         })
//     },[])

//     if(loading){
//         <h1>loading....</h1>
//     }
    
//   return (
//     <div>

//         <h1>User List</h1>
//         {users.map((user)=>{
//             return <p key='userId' >{user.name}</p>
//         })}
      
//     </div>
//   )
// }




