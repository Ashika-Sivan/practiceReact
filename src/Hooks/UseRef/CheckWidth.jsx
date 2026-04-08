import React, { useEffect, useState } from 'react'

export default function CheckWidth() {
    const [width,setWidth]=useState(window.innerWidth)
    useEffect(()=>{
        function handleWidth(){
            setWidth(window.innerWidth)
        }
        window.addEventListener('resize',handleWidth)
        return ()=>window.removeEventListener('resize',handleWidth)
    },[])
  return (
    <div>
        <h1>{width}</h1>
      
    </div>
  )
}
