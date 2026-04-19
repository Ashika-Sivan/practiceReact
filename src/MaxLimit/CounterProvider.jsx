import { createContext, useState } from "react";

const counterContext=createContext()
import React from 'react'

export default function CounterProvider({children}) {
    const [count,setCount]=useState(0)
  return (
    <div>
        <counterContext.Provider>

        </counterContext.Provider>
        
      
    </div>
  )
}
