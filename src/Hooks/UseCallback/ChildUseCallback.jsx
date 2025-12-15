import React from 'react'

const ChildUseCallback = React.memo(({count,onIncrement})=> {
    console.log('child renders');
    
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={onIncrement}>+</button>
      
    </div>
  )
})

export default ChildUseCallback
