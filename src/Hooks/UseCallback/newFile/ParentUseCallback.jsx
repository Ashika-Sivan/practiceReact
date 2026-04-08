// import React, { useCallback, useState } from 'react'
// import ChildUseCallback from './ChildUseCallback'

// export default function ParentUseCallback() {
//     const [count,setCount]=useState(0)


//     const handleClick=useCallback(()=>{
//         console.log('clicked')
//     },[])
//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={()=>setCount((c)=>c+1)}>Inc</button>
//       <ChildUseCallback onClick={handleClick}/>
//     </div>
//   )
// }
//////////////////////////////////////////////////////////
// import React, { useCallback, useState } from 'react'
// import ChildUseCallback from './ChildUseCallback'

// export default function ParentUseCallback() {
//   const [text,setText]=useState('')
//   const [count,setCount]=useState(0)

//   const handleChange=useCallback((value)=>{
//     setText(value)
//   },[])

//   return (
//     <div>
//       <button onClick={()=>setCount((p)=>p+1)}>count{count}</button>
//       <h1>{text}</h1>
//       <ChildUseCallback onChange={handleChange}/>  
//     </div>
//   )
// }

//................................................................................................

