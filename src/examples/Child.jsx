import React from 'react'

const Child = ({value}) => {
    console.log('child rendered');
    
  return (
    <div>
      <button onClick={value}>ok</button>
    </div>
  )
}

export default Child
