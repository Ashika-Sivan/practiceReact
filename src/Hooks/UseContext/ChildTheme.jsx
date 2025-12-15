import React from 'react'
import { useContext } from 'react'
import { userContext } from './userContext'
export default function ChildTheme() {
    const {theme,toggleTheme}=useContext(userContext)
  return (
    <div style={{background:theme==='dark'?'#000':'#fff',color:theme==='dark'?'#fff':'#000'}}>
        <button onClick={toggleTheme}>Change</button>
      
    </div>
  )
}
