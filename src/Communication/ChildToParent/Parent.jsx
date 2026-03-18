// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {

//     const [text,setText]=useState('')
//     function handleText(data){
//         setText(data)
//     }

//   return (
//     <div>
//         <h1>Parent Component</h1>
//         <h3>Recieving data from child:{text}</h3>

//         <Child sendData={handleText}/>


      
//     </div>
//   )
// }




//     </div>
//   )
// }

/////////////////////////////////////////////////////////////////////////

// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {

//     const [value,setValue]=useState('')

//   return (
//     <div>
//         <h1>{value}</h1>
//         <Child update={setValue}/>
      
//     </div>
//   )
// }
/////////////////////////////////////////////////////////////////////////

// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const [count,setCount]=useState(0)
//   return (
//     <div>
//         <h1>{count}</h1>
//         <Child increment={()=>setCount(count+1)}/>
      
//     </div>
//   )
// }
////////////////////////////////////////////////////////////
// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const [message,setMessage]=useState('')
//     function handleMsg(data){
//         setMessage(data)

//     }
//   return (
//     <div>
//         <h1>Parent</h1>
//         <h3>{message}</h3>
//         <Child sendData={handleMsg}/>
//     </div>
//   )
// }
////////////////////////////////////////////////////////////
// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const [count,setCount]=useState(0)

//     function handleSubmit(type){
//         if(type=='increment'){
//             setCount((prev)=>prev+1)
//         }else if(type==='decrement'){
//             setCount((prev)=>prev+1)
//         }

//     }
//   return (
//     <div>
//         <h2>{count}</h2>
//         <Child updateCount={handleSubmit}/>
      
//     </div>
//   )
// }
////////////////////////////////////////////////////////////////////////////
// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const [text,setText]=useState('')
//     function handleText(data){
//         setText(data)
//     }
//   return (
//     <div>
//         <h1>{text}</h1>
//         <Child sendText={handleText}/>
      
//     </div>
//   )
// }
//*************************************************************************************************************************** */
// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const [data,setData]=useState('')
//     function handleData(value){
//         setData(value)

//     }
//   return (
//     <div>
//         <h1>{data}</h1>
//         <Child passData={handleData}/>

      
//     </div>
//   )
// }

//////////////////////////////////////////////////////////////////////////
// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const [text,setText]=useState('')
//     function handleText(data){
//         setText(data)
//     }
//   return (
//     <div>
//         <h1>{text}</h1>
//         <Child passData={handleText}/>
        
      
//     </div>
//   )
// }


//******************************************************************************************************************************** */
// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const [count,setCount]=useState(0)
//     function addCount(){
//         setCount(C=>C+1)
//     }
//     function dedCount(){
//         setCount(c=>c-1)
//     }
//   return (
//     <div>

//         <h1>{count}</h1>
//         <Child add={addCount} ded={dedCount}/>
      
//     </div>
//   )
// }
//***************************************************************************************************************** */
