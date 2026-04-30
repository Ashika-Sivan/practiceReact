// import React, { useState } from 'react'
// import ChildA from './ChildA'
// import ChildB from './ChildB'

import { createContext, useCallback, useState } from "react";

// export default function Parent() {
//     const [count,setCount]=useState(0)
//   return (
//     <div>
//         <ChildA send={count}/>
//         <ChildB pass={setCount}/>
      
//     </div>
//   )
// }

//////////////////////////////////////////////////////////////////////
export const SibContext=createContext()
import React from 'react'
import ChildA from "./ChildA";
import ChildB from "./ChildB";

export default function Parent() {
  const [message,setMessage]=useState('')
  

  const sendMessage=useCallback((msg)=>{
    setMessage(msg)

  },[])
  return (
    <div>
     <SibContext.Provider value={{message,sendMessage}}>
      <ChildA />
      <ChildB/>
     </SibContext.Provider>
      
    </div>
  )
}

