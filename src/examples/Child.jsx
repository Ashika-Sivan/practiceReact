// import React from 'react'

// const Child = ({value}) => {
//     console.log('child rendered');
    
//   return (
//     <div>
//       <button onClick={value}>ok</button>
//     </div>
//   )
// }

// export default Child
////////////////////////////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function Child({sendData}) {
//   const [input,setInput]=useState('')


//   function handleInput(e){
//     e.preventDefault()
//     sendData(input)
//   }
  
//   return (
//     <form onSubmit={handleInput}>
//       <input type="text"  value={input} onChange={(e)=>setInput(e.target.value)} />
//       <button type='submit'>send</button>
//     </form>
//   )
// }

//********************************************************FORWARD REF********************************************************* */
// import React from 'react'

// const Child = React.forwardRef((props,ref) => {
//   return <input ref={ref} type='text'/>
// })

// export default Child

///************************************************************************************************************** */
// import React from 'react'

// const Child = React.forwardRef((props,ref) => {
//   return <input type="text" ref={ref} />
// })

// export default Child
//************************************************************************************************************************* */

//scrollable event
// import React from 'react'

// const Child = React.forwardRef((props,ref) => {
//   return (
//     <div ref={ref} style={{height:'150px', overflowY:'scroll',border:'1px solid black'}}>
//       {Array.from({length:50},(_,i)=>(
//         <p key={i}>item {i}</p>
//       ))}
      
//     </div>
//   )
// })

// export default Child
////////////////////////////////////////////////////////////////////////////////
//form validation
import React from 'react'

const Child = React.forwardRef((props,ref)=> {
  return <input ref={ref}{...props}/>
})

export default Child
