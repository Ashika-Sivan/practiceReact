// import React, { useRef } from 'react'

// export default function NewForm() {
//     const emailRef=useRef(null)
//     const passwordRef=useRef(null)

//     const handleSubmit=(e)=>{
//         e.preventDefault()

//         const email=emailRef.current.value
//         const password=passwordRef.current.value
//         console.log(email)
//         console.log(password);
        
//     }
//   return (
//     <div>
//         <form onSubmit={handleSubmit}>
//             <input type="text" ref={emailRef} placeholder='enter the email'  />
//             <input type="text" ref={passwordRef} placeholder='enter password' />
//             <button type="submit">login</button>
//         </form>

      
//     </div>
//   )
// }

/////////////////////////////////////////////
import React, { useRef, useState } from 'react'

export default function NewForm() {
    const timerRef=useRef(null)
    const [second,setSecond]=useState(0)

    function start(){
        if(!timerRef.current!==null)return ;
        timerRef.c
    }
  return (
    <div>
      
    </div>
  )
}

