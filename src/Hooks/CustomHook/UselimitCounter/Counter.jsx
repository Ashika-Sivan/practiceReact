import React from 'react'
import UseLimitCounter from './UseLimitCounter'

export default function Counter() {
    const {increment,decrement,reset,counter}=UseLimitCounter(5)
  return (
    <div>
        <h1>{counter}</h1>
        <button onClick={()=>increment()}>+</button>
        <button onClick={()=>decrement()}>-</button>
        <button onClick={()=>reset()}>Reset</button>
    </div>
  )
}
