import React, { useReducer, useState } from 'react'

const reducer=(state,action)=>{
    switch(action.type){
        case '+':
            return state+1
        case '-':
            return state-1
        case 'Reset':
            return 0
        default:
            return state
    }
}


export default function UseReducer() {
    const [count,dispatch]=useReducer(reducer,0)
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>dispatch({type:'+'})}>+</button>
        <button onClick={()=>dispatch({type:'-'})}>-</button>
        <button onClick={()=>dispatch({type:'Reset'})}>Reset</button>
      
    </div>
  )
}
