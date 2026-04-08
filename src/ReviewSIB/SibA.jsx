import React, { useContext } from 'react'
import { ParentContex } from './Parent'

export default function SibA() {
    const {hanldeCount}=useContext(ParentContex)
  return (
    <div>
        <button onClick={hanldeCount}>ok</button>
      
    </div>
  )
}
