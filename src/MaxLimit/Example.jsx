import React, { useState } from 'react'
import Child from './Child'

export default function Example() {
    const [data,setData]=useState('')
    function handleData(value){
        setData(value)
    }
  return (
    <div>
        <h1>{data}</h1>
      <Child prop={handleData}/>
    </div>
  )
}
