import React, { useContext } from 'react'
import { ThemeContext } from './ThemeConetxt'

export default function Theme() {
    const {theme,setTheme}=useContext(ThemeContext)
  return (
    <div style={{backgroundColor:theme==='dark'?'#fff':'#000'}}>
        <h1>hii</h1>
        <button onClick={()=>setTheme(theme==='dark'?'light':'dark')}>ok</button>
      
    </div>
  )
}
