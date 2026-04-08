// import React from 'react'

// const ChildUseCallback = React.memo(({onClick}) => {
//     console.log('child rendered')
//   return (
//     <div>
//         <button onClick={onClick}>click me</button>
      
//     </div>
//   )
// })

// export default ChildUseCallback
///////////////////////////////////////////////////////////////////////////////
import React from 'react'

const ChildUseCallback = React.memo(({onChange}) => {
    console.log('child rendered')
  return (
    <div>
      <input type="text" onChange={(e)=>onChange(e.target.value)} />
    </div>
  )
})

export default ChildUseCallback
