// import React, { useEffect, useRef } from 'react'

// export default function AutoFocus() {
//     const inputRef=useRef(null)

//     useEffect(()=>{
//         inputRef.current.focus()
//     },[])



//   return (
//     <div>
//         <input type="text" ref={inputRef}/>
      
//     </div>
//   )
// }


// import React, { useRef } from 'react'

// export default function AutoFocus() {
//     const emailRef=useRef(null)
//     const handleButton=()=>{
//         emailRef.current.focus()
//     }
//   return (
//     <div>
//         <input type="text" ref={emailRef} placeholder='enter email' />
//         <button onClick={handleButton}>ok</button>
      
//     </div>
//   )
// }

// import React from 'react'
// import Form from './Form'

// export default function AutoFocus() {
//     const {seconds,start,stop,reset}=Form()
//   return (
//     <div>
//         <h2>Time:{seconds}s</h2>
//         <button onClick={start}>start</button>
//         <button onClick={stop}>Stop</button>
//         <button onClick={reset}>reset</button>
      
//     </div>
//   )
// }

//////////////////////////////////////////////////////////////////

// import React from 'react'
// import UseTimer from './Form'

// export default function AutoFocus() {
//   const {second,start,stop}=UseTimer()
//   return (
//     <div>
//       <h1>{second}</h1>
//       <button onClick={start}>start</button>
//       <button onClick={stop}>stop</button>
      
//     </div>
//   )
// }

