import React, { useRef } from 'react'

export default function ToggleUncontrolled() {
    const checkBoxRef=useRef(false)
    function handleRef(){
        checkBoxRef.current.checked=!checkBoxRef.current.checked
    }
  return (
    <div>
        <input type="checkbox" ref={checkBoxRef} />
        <button onClick={handleRef}>send</button>
      
    </div>
  )
}
