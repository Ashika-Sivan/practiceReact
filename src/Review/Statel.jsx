// import React, { useState } from 'react'

// export default function Statel() {
//     const [data,setData]=useState('')
//     function sendingData(){
//         setData('hey i am  button clicked')
//     }
//   return (
//     <div>
//         <h1>Parent</h1>
//         <h3>{data}</h3>
//         <button onClick={(e)=>sendingData(e.target.value)}>ok</button>
      
//     </div>
//   )
// }
// import React, { useState } from 'react'

// export default function Statel() {
//     const [valInput,setValInput]=useState('')
//     const [submitVal,setSubmitVal]=useState('')

//     const handleVal=(e)=>{
//         setValInput(e.target.value)

//     }
//     const handleButton=()=>{
//         setSubmitVal(valInput)
//         setValInput('')
//     }
//   return (
//     <div>
//         <h3>{submitVal}</h3>
//         <input type="text" value={valInput} onChange={handleVal} />
//         <button onClick={handleButton}>send</button>

      
//     </div>
//   )
// }


// import React, { useState } from 'react'

// export default function Statel() {
//     const [count,setCount]=useState(0)
//     const [theme,setTheme]=useState('dark')
//   return (
//     <div style={{backgroundColor:theme==='dark'?'#fff':'#692c2c'}}>
//         <h1>My Counter App</h1>
//         <h3>{count}</h3>
//         <button onClick={()=>setCount((prev)=>prev+1)}>add</button>
//         <button onClick={()=>setCount((prev)=>prev-1)}>sub</button>
//         <button onClick={()=>setCount(0)}>Reset</button>
//         <button onClick={()=>setTheme(theme==='dark'?'light':'dark')}>ok</button>
       
//     </div>
//   )
// }

// import React, { useState } from 'react'

// export default function Statel() {
//     const [active,setIsActive]=useState(false)
//   return (
//     <div>
//       <input type="checkbox"  checked={active} onChange={()=>setIsActive(!active)}/>
//       <button onClick={()=>setIsActive(!active)}>ok</button>
//     </div>
//   )
// }



// import React, { useState } from 'react'

// export default function Statel() {
//     const [text,setText]=useState('')
//     const [age,setAge]=useState(0)
//     const [isActive,setActive]=useState(false)

//     function handleText(e){
//         setText(e.target.value)
//     }

//     function handleAge(e){
//         setAge(e.target.value)
//     }

//   return (
//     <div>
//         <input type="text"  value={text} onChange={handleText} />
//         <input type="number"  value={age} onChange={handleAge} />
//         <input type="checkbox" checked={isActive} onChange={()=>setActive(!isActive)} />
//         <button onClick={()=>setActive(!isActive)}>toggle</button>
      
//     </div>
//   )
// }




















// import React from 'react'
// const lazyChild=React.lazy(()=>import('./Child'))

// export default function Statel() {
    
//   return (
//     <div>
//         <h1>this is home page</h1>
      
//     </div>
//   )
// }
