import React, { useState } from 'react'

export default function useCounter() {
    const [count,setCount]=useState(0)
    function add(){
        setCount((c)=>c+1)
    }
    function dec(){
        setCount((c)=>c-1)
    }
    function reset(){
        setCount(0)
    }
  return (
    {add,dec,reset,count}
  )
}
