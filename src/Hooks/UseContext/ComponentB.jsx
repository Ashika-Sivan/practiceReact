import React from 'react'
import { useContext } from 'react'
import { userContext } from './userContext'

export default function ComponentB() {
  const {count,setCount}=useContext(userContext)
  return (
    <div>
      <h1>this is component B</h1>
      <p>{count}</p>
      <button onClick={()=>setCount(c=>c+1)}>+</button>
      
    </div>
  )
}
