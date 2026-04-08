import { Children, createContext, useState } from "react";
import React from 'react'

export const dataContext=createContext()

export default function Provider({children}) {
    const [toggle,setToggle]=useState(false)

    function handleClick(){
        setToggle(!toggle)
    }
  return (
    <dataContext.Provider value={{toggle,handleClick,setToggle}}>
        {children}
    </dataContext.Provider>

  )
}
