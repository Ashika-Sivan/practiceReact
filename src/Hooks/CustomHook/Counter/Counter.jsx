import React from 'react'
import useCounter from './FunCounter'

export default function Counter() {
   const {add,dec,reset,count}=useCounter()
   return(
    <div>
        <h1>{count}</h1>
        <button onClick={()=>add()}>+</button>
        <button onClick={()=>dec()}>-</button>
        <button onClick={()=>reset()}>RESET</button>
    </div>

   )
}
