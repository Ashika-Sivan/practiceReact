import React, { forwardRef } from 'react'

const Child = forwardRef((props,ref) => {
  return (
    <input type="text" ref={ref} placeholder='type something...' />
  )
})

export default Child
