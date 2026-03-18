// import React, { useEffect, useRef } from 'react'

// export default function AutoFocus() {

//     const inputRef=useRef(null)

//     // useEffect(()=>{
//     //     inputRef.current.focus()  //when page reload
//     // },[])

//     const handleFocus=()=>{
//         inputRef.current.focus()  //when the vbutton click
//     }

//   return (
//     <div>
//         <input type="text" ref={inputRef} placeholder='type here' />
//         <button onClick={()=>handleFocus()}>send</button>
      
//     </div>
//   )
// }



// import React, { useRef } from 'react'

// export default function AutoFocus() {
//     const renderCount=useRef(0)
//     renderCount.current++
//   return (
//     <div>
//      <h2>Rendered {renderCount.current} times</h2>;
      
//     </div>
//   )
// }

// import React, { useRef } from 'react'

// export default function AutoFocus() {
//     const counterRef=useRef(0)
//     counterRef.current++
//   return (
//     <div>
//         <h2>render{counterRef.current} times</h2>
      
//     </div>

//   )
// }



// import React, { useEffect, useRef, useState } from 'react'

// export default function AutoFocus() {
//     const [count,setCount]=useState(0)
//     const prevCount=useRef(null)

//     useEffect(()=>{
//         prevCount.current=count  //for getting prev
//     },[count])
//   return (
//     <div>
//         <h2>Current:{count}</h2>
//         <h2>Previous:{prevCount.current}</h2>
//         <button onClick={()=>setCount(count+1)}>inc</button>
      
//     </div>
//   )
// }

// import React, { useEffect, useRef, useState } from 'react'

// export default function AutoFocus() {
//     const [count,setCount]=useState(0)
//     const prevCount=useRef(0)

//     useEffect(()=>{
//         prevCount.current=count
//     },[count])
//   return (
//     <div>
//       <h1>Current:{count}</h1>
//       <h2>previous:{prevCount.current}</h2>
//       <button onClick={()=>setCount((P)=>P+1)}>INc</button>
//     </div>
//   )
// }




import React, { useRef } from 'react'

export default function AutoFocus() {
    
    const inputRef=useRef()

    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(inputRef.current.value);
        

    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" ref={inputRef} />
            <button type='submit'>submit</button>
        </form>
      
    </div>
  )
}




















////////////////////////////////////////////////////////////////////
// import React, { useRef } from 'react'

// export default function AutoFocus() {
//     const bottomRef=useRef(null)

//     const handeleRef=()=>{
//         bottomRef.current.scrollIntoView({behavior:'smooth'})
//     }

//   return (
//     <div>
//         <button onClick={handeleRef}>go to bottom</button>
//         <div style={{height:'1000px'}}></div>
//         <div ref={bottomRef}>
//         <h1>this is bottom</h1>
//         </div>
      
//     </div>
//   )
// }


