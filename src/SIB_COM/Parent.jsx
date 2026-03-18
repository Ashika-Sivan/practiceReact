// import { createContext, useState } from "react";
// import React from 'react'
// import ChildA from "./ChildA";
// import ChildB from "./ChildB";

// import { Children, createContext, useState } from "react";

// export const SibContext=createContext(null)

// export default function Parent() {
//     const [count,setCount]=useState(0)
//   return (
//   <SibContext.Provider value={{count,setCount}}>
//     <ChildA/>
//     <ChildB/>
//   </SibContext.Provider>
//   )
// }


////////////////////////////////////////////////////////////
// export const UserContext=createContext(null)
// import React from 'react'
// import ChildA from "./ChildA";
// import ChildB from "./ChildB";

// export default function ParentProvider() {
//     const [userName,setUserName]=useState('')
//   return (
//     <div>
//         <UserContext.Provider value={{userName,setUserName}}>
//          <ChildA/>
//          <ChildB/>
//         </UserContext.Provider>
      
//     </div>
//   )
// }
// export const SibContext=createContext(null)
// import React from 'react'
// import ChildB from "./ChildB";
// import ChildA from './ChildA'

// export default function ParentProvider({children}) {
//   const [user,setUser]=useState('')
//   return (
//     <div>
//       <SibContext.Provider value={{user,setUser}}>
//       {children}
//       </SibContext.Provider>
      
//     </div>
//   )
// }
//////////////////////////////////////////////////////////////////////////////




