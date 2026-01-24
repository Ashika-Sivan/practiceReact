// import React from 'react'
// import UseCallback from './UseCallback';

// const ChildUseCallback = React.memo(({count,onIncrement})=> {
//     console.log('child renders');
    
//   return (
//     <div>
//         <h1>{count}</h1>
//         <button onClick={onIncrement}>+</button>
      
//     </div>
//   )
// })

// export default ChildUseCallback
////////////////////////////////////////////////////////////


// import React from 'react'

// const ChildUseCallback = React.memo(({name}) => {
//   return (
//     <div>
//       <h1>Hello {name}</h1>
      
//     </div>
//   )
// })

// export default ChildUseCallback

/////////////////////////////////////////////////////



// import React from 'react'

// export default function ChildUseCallback({onSendSum}) {
//     const arr=[1, 23, 12, 2, 22, 35, 5, 3, 256, 234, 25, 235, 32, 32]
//     function secMiddleSum()
//     {const middle=arr.slice(5,10)
//     const sum=middle.reduce((acc,curr)=>acc+curr,0)
//     onSendSum(sum)
//     }
    
//   return (
//     <div>
//         <button onClick={secMiddleSum}>middle 5</button>

      
//     </div>
//   )
// }
///////////////////////////////////////////////////////
