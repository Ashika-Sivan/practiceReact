import React, { useState } from 'react'

export default function Child({props}) {
    const [input,setInput]=useState('')
    const handleClick=()=>{
       props(input)
    }
    
  return (
    <div>
        <input type="text" onChange={(e)=>setInput(e.target.value)} />
        <button onClick={handleClick}>ok</button>
      
    </div>
  )
}
