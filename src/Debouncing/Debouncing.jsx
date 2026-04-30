import React, { useEffect, useState } from 'react'

export default function Debouncing() {
    const [input,setInput]=useState('')

    useEffect(()=>{
        const timer=setTimeout(()=>{
            if(input){
                setInput(input)
            }
        },500)
        return ()=>clearTimeout(timer)
    },[input])
  return (
    <div>
        <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} />
        <h1>{input}</h1>
    </div>
  )
}
