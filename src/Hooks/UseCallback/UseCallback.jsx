import React, { useCallback, useState } from 'react'
import ChildUseCallback from '../../Hooks/UseCallback/ChildUseCallback'

export default function UseCallback() {
    const [count,setCount]=useState(0)
    const handleIncrement=useCallback(()=>{
        setCount((c)=>c+1)
    },[])
  return (
   <ChildUseCallback count={count} onIncrement={handleIncrement}/>
  )
}
