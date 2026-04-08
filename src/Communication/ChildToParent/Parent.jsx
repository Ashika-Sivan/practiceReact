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
// [PRACTICE FROM THE BEGINING]
// import React, { useState } from "react"
// import Child from "./Child"

// export default function Parent(){
//     const [message,setMessage]=useState('')
//     function handleMessage(data){
//         setMessage(data)
//     }
//     return (
//         <div>
//             <h1>this is parent componenet</h1>
//             <h3>Message from child:-{message}</h3>
//            <Child send={handleMessage}/>

//         </div>
//     )
// }
//****************************************************************************************** */
//child has a button
//each click increases count
//parent shows the total amount

// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const [counter,setCounter]=useState(0)
//     function handleCount(){
//         setCounter((c)=>c+1)
//     }
//   return (
//     <div>
//         <h1>counting:{counter}</h1>
//         <Child send={handleCount}/>
      
//     </div>
//   )
// }
/////////////////////////////////////////////
//child has a toggle button 
// parent update it
// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const[status,setstatus]=useState(false)
//     function changeStatus(data){
//         setstatus(data)
//     }
//   return (
//     <div>
//         <h1>status:{status?'ON':'OFF'}</h1>
//         <Child send={changeStatus} currentStatus={status}/>

      
//     </div>
//   )
// }

///////////////////////////////////////////

//child has an input +add button
//parent maintains an array
// display list in parent
// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const [items,setItems]=useState([])
//     function addItems(value){
//         setItems((p)=>[...p,value])
//     }

//     function deleteItems(index){
//         setItems((prev)=>prev.filter((_,i)=>i!==index))

//     }
//   return (
//     <div>
//         <h1>TODO LIST</h1>
//         <Child send={addItems}/>
//         <ul>
//             {items.map((item,index)=>(
//                 <li key={index}>
//                     {item}
//                     <button onClick={()=>deleteItems(index)}>❌</button>
//                 </li>
//             ))}
//         </ul>
        
      
//     </div>
//   )
// }
//deeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee

// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const [items,setItems]=useState([
//         'apple',
//         'orange',
//         'banana'
//     ])

//     function handleDelete(index){
//         setItems((p)=>p.filter((_,item)=>item!==index))
//     }
//   return (
//     <div>
//         <h1>items list</h1>
//         <ul>
//             {items.map((item,index)=>(
//                 <Child key={index} item={item} index={index} onDelete={handleDelete}/>
                
//             ))}

//         </ul>
        
      
//     </div>
//   )
// }
/////////////////////////////////////////////////////////////////


//child has form =>send objects=>parent stores/displays
import React, { useState } from 'react'
import Child from './Child'

export default function Parent() {
    const [data,setData]=useState([])

    function handleForm(value){
        setData((p)=>[...p,value])
    }
  return (
    <div>
        <h2>user data</h2>
        <Child send={handleForm}/>
        {data.map((item,index)=>(
            <div key={index}>
                <p>Name:{item.name}</p>
                <p>email:{item.email}</p>
            </div>
        ))}
      
    </div>
  )
}
