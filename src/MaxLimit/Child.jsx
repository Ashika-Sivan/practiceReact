import React, { useState } from 'react'

export default function Child({handleData}) {
    const [name,setName]=useState()
   
   
  return (
    <div>
        <input type="text" onChange={(e)=>handleData(name)} />
      
    </div>
  )
}
