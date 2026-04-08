import React, { useContext } from 'react'
import { dataContext } from './Provider'

export default function Button() {
    const {handleClick}=useContext(dataContext)
  return (
    <div>
        <button onClick={handleClick}>ok</button>
      
    </div>
  )
}
