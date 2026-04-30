// import React from 'react'

// export default function ChildB({pass}) {
//   return (
//     <div>
//         <button onClick={()=>pass((p)=>p+1)}>inc</button>
      
//     </div>
//   )
// }



/////////////////////////////////////////////////////////
import React, { useContext, useEffect, useState } from 'react'
import { SibContext } from './Parent'

export default function ChildB() {
  const [input,setInput]=useState('')
  const {sendMessage}=useContext(SibContext)

  useEffect(()=>{
    const timer=setTimeout(()=>{
      if(input){
        sendMessage(input)
      }
    },500)

    return ()=>clearTimeout(timer)
  },[input,sendMessage])

  function handleInput(){
    sendMessage(input)
  }
  return (
    <div>
      <button onClick={handleInput}>send</button>
      <input type='text' onChange={(e)=>setInput(e.target.value)}/>
      
    </div>
  )
}
