import React, { useState } from 'react'
import { userContext } from './userContext'
import ComponentB from '../../Hooks/UseContext/ComponentB'


export default function ComponentA() {
  const [count,setCount]=useState(0)
  return (
    <div>
      <userContext.Provider value={{count,setCount}}>
        <ComponentB/>
      </userContext.Provider>
      
    </div>
  )
}
