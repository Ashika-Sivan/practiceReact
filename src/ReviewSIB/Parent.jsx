import React, { Children, createContext, useState } from 'react'
export const ParentContex=createContext()

export default function ParentProvider(children) {
    const [count,setCount]=useState(0)

    function hanldeCount(){
        setCount((c)=>c+1)
    }
  return (

    <ParentContex value={{count,hanldeCount}}>
       {children}
    </ParentContex>
  )
}
