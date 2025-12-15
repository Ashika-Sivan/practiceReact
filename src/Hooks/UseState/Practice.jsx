import React, { useState } from 'react'
import './Practice.css'

export default function Practice() {
    const [value,setValue]=useState(0)
    const [color,setColor]=useState('white')


    useEffect(()=>{
          
    })
  return (
    <div  className='usage'>
        <div className='usage-item' style={{background:color}}>
             <h1>{value}</h1>
        <button onClick={()=>setValue(state=>state+1)}>Increment</button>
        <button onClick={()=>setValue(state=>state-1)}>Decrement</button>
        </div>
        
        
        <button onClick={()=>setColor('blue')}>Blue</button>
        <button onClick={()=>setColor('green')}>Green</button>
      
    </div>
  )
}
