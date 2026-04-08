import React from 'react'
import {useDispatch} from 'react-redux'
import { setName } from './Slice'
export default function Child() {
    const dispatch=useDispatch()
  return (
    <div>
        <button onClick={()=>dispatch(setName('hey i am '))}>send</button>
      
    </div>
  )
}
