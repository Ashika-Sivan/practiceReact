import React, { useMemo, useState } from 'react'

export default function UseMemo() {
    const [value,setValue]=useState(0);
    const [input,setInput]=useState(0);

    const square=useMemo(()=>{
        console.log('calculating the square...');
        return input * input
    },[input])

    const handleValue=()=>{
        setValue(prev=>prev+1)
    }

    const handleInputChange=(e)=>{
        setInput(e.target.value)
    }
  return (
    <div>
        <h1>Use memo square calculations</h1>
        <input type="text" value={input} onChange={handleInputChange} placeholder='enter a number' />
        <p>square of {input}:{square}</p>
        <button onClick={handleValue}>RerenderCounter:{value}</button>
      
    </div>
  )
}
