// import React from 'react'

// export default function ChildA({send}) {
    
//   return (
//     <div>
//         <h1>{send}</h1>
      
//     </div>
//   )
// }

///////////////////////////////////////////////////////
import React, { useContext } from 'react'
import { SibContext } from './Parent'

export default function ChildA() {
  const {message}=useContext(SibContext)
  return (
    <div>
      <h1>{message}</h1>
      
    </div>
  )
}
