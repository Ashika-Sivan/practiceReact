// import React, { useCallback, useState } from 'react'
// import ChildUseCallback from '../../Hooks/UseCallback/ChildUseCallback'

// export default function UseCallback() {
//     const [count,setCount]=useState(0)
//     const handleIncrement=useCallback(()=>{
//         setCount((c)=>c+1)
//     },[])
//   return (
//    <ChildUseCallback count={count} onIncrement={handleIncrement}/>
//   )
// }
/////////////////////////////////////////////
// import React, { useCallback, useState } from 'react'
// import ChildUseCallback from '../../Hooks/UseCallback/ChildUseCallback'

// export default function UseCallback() {

//   const [count,setCount]=useState(0)
//   const handelClick=useCallback(()=>{
//     setCount((prev)=>prev+1)
//   },[])
//   return (
//     <div>
//       <div>{count}</div>
//       <ChildUseCallback count={count} onIncrement={handelClick}/>
//     </div>
//   )
// }

//////////////////////////////////////////////////////

// import React, { useState } from 'react'
// import ChildUseComponent from '../../Hooks/UseCallback/ChildUseCallback'

// export default function UseCallback() {

//   const [count,setCount]=useState(0)
//   return (
//     <div>
//       <ChildUseComponent name="ashika"/>
//       <button onClick={()=>setCount(c=>c+1)}>+</button>
      
//     </div>
//   )
// }
//////////////////////////////////////////////////////////////////////




// import React, { Suspense } from 'react'

// const demoComponent=React.lazy(()=>import('../../Hooks/CustomHook'))
// export default function myComponent() {
//   return (
//     <div>

//         <Suspense fallback={<p> loading......</p>}>
//             <demoComponent/>
//         </Suspense>
      
//     </div>
//   )
// }

////////////////////////////////////////////////////////////////////////

//parent


import React, { useState } from 'react'
import ChildUseCallback from './ChildUseCallback'

export default function UseCallback() {
  const [sum,setSum]=useState(0)

  function handleSum(value){
    setSum(value)
  }
  
  return (
    <div>
      <h1>Child to Parent</h1>
      <ChildUseCallback onSendSum={handleSum}/>
      <h2>sum recieved from child:{sum}</h2>
      
    </div>
  )
}

