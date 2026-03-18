import React, { createContext, useState } from 'react'
    export const ToggleContext=createContext(null)

export default function ToggleProvider({children}) {

    const [isOn,setIsOn]=useState(false)

    function handleToggle(e){
        setIsOn((prev)=>!prev)
    }
  return (
    <ToggleContext.Provider value={{isOn,handleToggle,setIsOn}}>
        {children}
    </ToggleContext.Provider>
  )
}
