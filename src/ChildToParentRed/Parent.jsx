import React from 'react'
import { useSelector } from 'react-redux'

export default function Parent() {
    const name=useSelector((p)=>p.user.name)
  return (
    <div>
        <h1>parent component</h1>
        <p>recieved from child:{name}</p>
      
    </div>
  )
}
