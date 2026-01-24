import React, { useState } from 'react'

export default function UseLimitCounter(limit) {
    const [counter,setCounter]=useState(0)

    function increment(){
        if(counter<limit){
            setCounter(counter+1)
        }
    }


    function decrement(){
        if(counter>0){
            setCounter(counter-1)
        }
    }

    function reset(){
        setCounter(0)
    }

  return {increment,decrement,reset,counter}
    
}
