import React from 'react'

export default function Button({text}) {
    console.log('button rendered`');
    
  return (
    <div>
        <button>{text}</button>
      
    </div>
  )
}
