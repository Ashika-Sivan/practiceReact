// // import React, { useRef } from 'react'

// // export default function Form() {
// //     const emailRef=useRef(null)
// //     const passwordRef=useRef(null)

// //     const handleSubmit=(e)=>{
// //         e.preventDefault()
  
// //     const email=emailRef.current.value
// //     const password=passwordRef.current.value
// //     console.log(email,password);
// //     }

// //   return (

// //         <form onSubmit={handleSubmit}>
// //             <input type="text" ref={emailRef}  placeholder='enter email'/>
// //             <input type="password" ref={passwordRef} placeholder='enter password' />
// //              <button type="submit">Login</button>
// //         </form>
// //   )
// // }

// ////////////////////////////////////////////////////////////
// import React, { useRef } from 'react'

// export default function Form() {
//     const emailRef=useRef(null)
//     const passwordRef=useRef(null)

//     const handleSubmit=(e)=>{
//         e.preventDefault()

//         const email=emailRef.current.value
//         const password=passwordRef.current.value

//         emailRef.current.value=''
//         passwordRef.current.value=''

//         console.log(email,password);
        
//     }
//   return (
//     <form onSubmit={handleSubmit}>
//         <input type="text" ref={emailRef} placeholder='enter email' />
//         <input type="password" ref={passwordRef} placeholder='enter password' />
//         <button type='submit'>ok</button>
//     </form>
//   )
// }



// import React, { useRef } from 'react'

// export default function Form() {
//     const buttonRef=useRef(0)

//     const handleButtun=()=>{
//         buttonRef.current++
//         console.log(buttonRef.current);    
//     }
//   return (
//     <div>

// <button onClick={handleButtun}>ok</button>      
//     </div>
//   )
// }


// import React, { useEffect, useRef, useState } from 'react'

// export default function Form() {
//     const [count,setCount]=useState(0)
//     const prefRef=useRef(null)

//     useEffect(()=>{
//         prefRef.current=count
//     })
//   return (
//     <div>
//         <h1>current:{count}</h1>
//         <h3>previous:{prefRef.current}</h3>
//         <button onClick={()=>setCount(count+1)}>Inc</button>
      
//     </div>
//   )
// }

// import React, { useRef } from 'react'

// export default function Form() {
//     const timeRef=useRef(null)

//     const start=()=>{
//         timeRef.current=setTimeout(()=>{
//             console.log('Done');
            
//         },2000)
//     }

//     const stop=()=>{
//         clearTimeout(timeRef.current)
//     };
//   return (
//     <div>
//         <h1>{  timeRef.current}</h1>
//         <button onClick={start}>Start</button>
//         <button onClick={stop}>Stop</button>
      
//     </div>
//   )
// }


//Count

// import React, { useRef } from 'react'

// export default function Form() {

//     const countRef=useRef(0)

//     const handleCount=()=>{
//         countRef.current++
//         console.log('click',countRef.current);
        
//     }
//   return (
//     <div>
//         <button onClick={handleCount}>Click</button>
      
//     </div>
//   )
// }


//////////////////////////////////////////////////////////////


//timer
//focus
//custom hook
//custome hook for toggle,useCallback,react memo,lazy loading,context,

// import React, { useRef, useState } from 'react'

// export default function Form() {
//     const timeRef=useRef(null)
//     const [seconds,setSecond]=useState(0)

//     const start=()=>{
//         if(timeRef.current!==null)return ;
//         timeRef.current=setInterval(()=>{
//             setSecond((prev)=>prev+1)
//         },1000)
//     }

//     const stop=()=>{
//         clearInterval(timeRef.current)
//         timeRef.current=null
//     }

//     const reset=()=>{
//         stop()
//         setSecond(0)
//     }
//   return (
//     {seconds,start,stop,reset}
//   )
// }

//timer
//focus
//custom hook
// import React, { useState,useRef } from 'react'

// export default function UseTimer() {
//     const timeRef=useRef(null)
//     const [second,setSecond]=useState(0)

//     function start(){
//         if(timeRef.current!==null)return ;
//         timeRef.current=setInterval(()=>{
//             setSecond((prev)=>prev+1)
//         },1000)
//     }

//     function stop(){
//        clearInterval(timeRef.current)
//        timeRef.current=null
//     }
//   return (
//         {second,start,stop}   
   
//   )
// }
