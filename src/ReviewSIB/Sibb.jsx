import React, { useContext } from 'react'
import { ParentContex } from './Parent'

export default function Sibb() {
    const{count}=useContext(ParentContex)
  return (
    <div>
        <h1>{count}</h1>
      
    </div>
  )
}
