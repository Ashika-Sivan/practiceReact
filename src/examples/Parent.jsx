
///***************************************************FORWARD REF*************************************************** */
// import React, { useRef } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const inputRef=useRef()

//     const handleClick=()=>{
//         inputRef.current.focus()
//     }
//   return (
//     <div>
//        <Child ref={inputRef}/>
//         <button onClick={handleClick}>focus</button>
//     </div>
//   )
// }
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// import React, { useRef } from 'react'
// import Child from './Child'

// export default function Parent() {
//   const inputRef=useRef()

//   const focusInput=()=>{
//     inputRef.current.focus()
//   }
//   const clearInput=()=>{
//     inputRef.current.value=''
//   }
//   return (
//     <div>
//       <Child ref={inputRef}/>
//       <button onClick={focusInput}>focus</button>
//       <button onClick={clearInput}>clear</button>
      
//     </div>
//   )
// }

//********************************************************************************************************************
//  */


//scrollable event

// import React, { Children, useRef } from 'react'
// import Child from './Child'

// export default function Parent() {
//   const divRef=useRef()
//   const scrollEvent=()=>{
//     divRef.current.scrollTop=divRef.current.scrollHeight
//   }
//   return (
//     <div>
//       <Child ref={divRef}/>
//       <button onClick={scrollEvent}>scroll</button>
      
      
//     </div>
//   )
// }
//form validation///////////////////////////////////////////////////////////////////
import React, { useRef } from 'react'
import Child from './Child';

export default function Parent() {
  const nameRef=useRef();
  const emailRef=useRef()

  const handleSubmit=()=>{
    if(!nameRef.current.value){
      nameRef.current.focus()
      return 
    }
    alert('form submitted')
  }
  return (
    <div>
      <Child ref={nameRef} placeholder='name'/>
      <Child ref={emailRef} placeholder='email'/>
      <button onClick={handleSubmit}>submit</button>
      
    </div>
  )
}


