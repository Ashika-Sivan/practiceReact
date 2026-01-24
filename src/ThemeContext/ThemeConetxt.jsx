import { useContext, useState } from "react";
import { createContext } from "react";
export const ThemeContext=createContext(null)

import React from 'react'

export default function ThemeProvider({children}) {
    const [theme,setTheme]=useState('dark')
  return (
    <div>
        <ThemeContext.Provider value={{theme,setTheme}}>
            {children}
            </ThemeContext.Provider>
        
      
    </div>
  )
}
