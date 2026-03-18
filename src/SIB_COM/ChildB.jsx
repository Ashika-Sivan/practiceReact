// import React, { useContext } from 'react'
// import { SibContext } from './Parent'

// export default function ChildB() {
//     const {count}=useContext(SibContext)
//   return (
//     <div>
//         <h1>{count}</h1>
      
//     </div>
//   )
// }


//////////////////////////////////
// import React, { useContext } from 'react'
// import { UserContext } from './Parent'

// export default function ChildB() {
//     const {userName}=useContext(UserContext)
//   return (
//     <div>
//         <h1>{userName}</h1>

//     </div>
//   )
// }

///////////////////////////////////


import React, { useContext } from 'react'
import { SibContext } from './Parent'

export default function ChildB() {
    const {user}=useContext(SibContext)
  return (
    <div>
        <h1>{user}</h1>
      
    </div>
  )
}
