import React from 'react'

export default function ChildB({pass}) {
  return (
    <div>
        <button onClick={()=>pass((p)=>p+1)}>inc</button>
      
    </div>
  )
}
