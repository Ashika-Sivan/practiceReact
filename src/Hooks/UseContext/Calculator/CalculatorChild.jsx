import React from 'react'
import { useContext } from 'react'
import { userContext } from './userContext'

export default function CalculatorChild() {
    const {result,calculator}=useContext(userContext)
  return (
    <div>
        <h1>{result}</h1>
        <button onClick={calculator(10,20)}>add</button>
      
    </div>
  )
}
