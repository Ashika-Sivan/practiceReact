import React, { useState } from 'react'
import { userContext } from './userContext'
import CalculatorChild from './CalculatorChild'

export default function Calculator() {
    const [result,setResult]=useState(0)
    function calculator(a,b){
        setResult(a+b)
    }

  return (
    <div>
        <userContext.Provider value={{result,calculator}}>
            <CalculatorChild/>
        </userContext.Provider>
      
    </div>
  )
}
