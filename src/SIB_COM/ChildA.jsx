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

// import React, { useContext, useState } from 'react'
// import { SibContext } from './Parent'

// export default function ChildA() {
//   const {setUser}=useContext(SibContext)
//   return (
//     <div>
//       <input type="text" onChange={(e)=>setUser(e.target.value)} placeholder='enter your name' />
      
      
//     </div>
//   )
// }
//..............................................................................................................

// import React, { useState } from 'react'

// export default function ChildA() {
//   const [toggle,setToggle]=useState(false)
//   function handleToggle(){
//     setToggle(!toggle)
//   }
//   return (
//     <div>
//       <input type="checkbox" checked={toggle} onChange={setToggle} />
//       <button onClick={handleToggle}>on</button>
      
//     </div>
//   )
// }


import React from 'react'

export default function ChildA({value}) {
  return (
    <div>
        <input type="text" onChange={(e)} />
      
    </div>
  )
}
