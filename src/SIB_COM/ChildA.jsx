// // import React, { useContext } from 'react'
// // import { SibContext } from './Parent'

// // export default function ChildA() {
// //     const {setCount}=useContext(SibContext)
// //   return (
// //     <div>
// //         <button onClick={()=>setCount(prev=>prev+1)}>inc</button>
// //     </div>
// //   )
// // }
// ////////////////////////////////////////////////////////
// import React, { useContext } from 'react'
// import { UserContext } from './Parent'

// export default function ChildA() {
//     const {setUserName}=useContext(UserContext)
//   return (
//     <div>
//         <input type="text" onChange={(e)=>setUserName(e.target.value)} placeholder='enter the name' />
      
//     </div>
//   )
// }

import React, { useContext } from 'react'
import { SibContext } from './Parent'

export default function ChildA() {
  const {setUser}=useContext(SibContext)
  return (
    <div>
      <input type="text" onChange={(e)=>setUser(e.target.value)} placeholder='enter your name' />
      
      
    </div>
  )
}
