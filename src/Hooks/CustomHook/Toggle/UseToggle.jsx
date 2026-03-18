// import React, { useCallback, useState } from 'react'

// export default function UseToggle(initialValue=false) {
//   const [value,setValue]=useState(initialValue)
//   const toggle=useCallback(()=>{
//     setValue((prev)=>!prev)
//   },[])
//   const setTrue=useCallback(()=>setValue(true),[])
//   const setFalse=useCallback(()=>setValue(false),[])
//   return {value,toggle,setFalse,setTrue}
    
  
// }


import React, { useCallback, useState } from 'react'

export default function UseToggle() {
    const [value,setValue]=useState(false)
    const toggle=useCallback(()=>{
        setValue((prev)=>!prev)
    },[])
    const setTrue=useCallback(()=>setValue(true),[])
    const setFalse=useCallback(()=>setValue(false),[])
  return (
    {value,setFalse,setTrue,toggle}
  )
}
