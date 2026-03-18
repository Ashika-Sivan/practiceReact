// import React, { useState } from 'react'

// export default function Example() {
//     const [text,setText]=useState('')
//     function handleText(e){
//         setText(e.target.value)

//     }
//   return (
//     <div>
//       <h1>{text}</h1>
//       <input onChange={handleText} />
//     </div>
//   )
// }

// import React from 'react'

// export default function Example({isChecked}) {
//   function handleMessage(){
//     sendingData('hey this is me ')
//   }
//   return (
//     <div>
//       <h4>Child  component</h4>
//       <input type='checkbox' checked={isChecked} /> 
//     </div>
//   )
// }





// import React, { useState } from 'react'

// export default function Example() {
//     const [count,setCount]=useState(0)
//     function increment(){
//         setCount(p=>p+1)   
//     }
//     function decrement(){
//         setCount(p=>p-1)   
//     }
//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={increment}>Add</button>
//       <button onClick={()=>setCount(0)}>Reset</button>
//       <button onClick={decrement}>Subtract</button>
      
//     </div>
//   )
// }



// import React, { useState } from 'react'

// export default function Example() {
//     const [isActive,setIsActive]=useState(false)
//   return (
//     <div>
//         <input type="checkbox" checked={isActive} onChange={()=>setIsActive(!isActive)} />
//         <button onClick={()=>setIsActive(!isActive)} >toggle</button>

//     </div>
//   )
// }






// import React, { useState } from 'react'

// export default function Example() {
//     const [text,setText]=useState('')
//     const [ageNum,setAge]=useState(0)
//     const [isActive,setActive]=useState(false)
//     function handleTxt(e){
//         setText(e.target.value)
//     }
//     function handleAge(e){
//         setAge(e.target.value)
//     }
//     function handleActive(){
//         setActive(!isActive)
//     }
//   return (
//     <div>
//         <h1>{text}</h1>
//         <input type="text" onChange={handleTxt} />
//         <h2>{ageNum}</h2>
//         <input type="number" onChange={handleAge} />
//         <br />
//         <input type="checkbox" checked={isActive}onChange={handleActive} />
//         <button onClick={handleActive}> click me</button>
        
      
//     </div>
//   )
// }



////////////////////////////////////////////////////



// import React from 'react'

// export default function Example({value}) {
  
//   return (
//     <div>
//         <h1>{value.name}</h1>
//         <h1>{value.age}</h1>
      
//     </div>
//   )
// }



//////////////////////////////////////////////////////////

//parent to child

// import React from 'react'
// import App from '../../App'

// export default function Example({value}) {
//     const {text,handleText}=value
//   return (
//     <div>
//         <h1>{text}</h1>
//         <input type="text" onChange={handleText} />
      
//     </div>
//   )
// }
///////////////////////////////////////////////////////////////////

// import React from 'react'

// export default function Example() {
//     const name='namjoon'
//   return (
//     <div>
//         <h1>{name}</h1>
      
//     </div>
//   )
// }

///////////////////////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function Example({sendToParent}) {
//     const name='ashika'
//     function handling(){
//         sendToParent(name)
//     }
    
//   return (

//     <div>
//         <h2>child</h2>
//         <button onClick={handling}>Ok</button>

      
//     </div>
//   )
// }


///////////////////////////////conditional Rendering///////////////////////////
// import React from 'react'

// const Example = () => {
//     let name='ashika'
//   return (
//     <div>
//       <h2>{name}</h2>
//     </div>
//   )
// }

// export default Example
////////////////////////////////////////////////////////////////////////////////







// import React, { useState } from 'react'

// export default function Example() {
//     const [text,setText]=useState('')
//     function handleText(e){
//         setText(e.target.value)
//     }
//   return (
//     <div>
//         <h1>{text}</h1>
//         <input type="text" onChange={handleText} />
      
//     </div>
//   )
// }



// import React, { useState } from 'react'

// export default function Example() {
//     const [isActive,setIsActive]=useState('')
//     function handleSetActive(){
//         setIsActive(!isActive)
//     }
//   return (
//     <div>
//         <h1>{isActive}</h1>
//         <input type="checkbox" checked={isActive} onChange={setIsActive} />
//         <button onClick={handleSetActive}>check</button>
      
//     </div>
//   )
// }



// import React from 'react'

// // export default function Example({username}) {
// //   return (
    
// //       <h1>Hello,{username}</h1>
      
    
// //   )
// // }
/////////////////////////////////////////////////////////////////////
// import React from 'react'

// export default function Example({sendToParent}) {
//   const name='ashika'
//   function handleChange(){
//     sendToParent(name)
//   }
//   return (
//     <div>
//       <h1>child</h1>
//       <button onClick={handleChange}>Ok</button>
//     </div>
//   )
// }
////////////////////////////////////////////////////////////
// import React from 'react'

// export default function Example({sendData}){
//     const name='ashika'
//     function handling(){
//         sendData(name)
//     }
//   return (
//     <div>
//       <h1>child</h1>
//       <button onClick={handling}>send</button>
//     </div>
//   )
// }

//TODO
// import React, { useState } from 'react'

// export default function Example() {
//     const [task,setTask]=useState('')
//     const [list,setList]=useState([])
//     function addTask(){
//         setList((l)=>[...l,task])
//         setTask('')
//     }
//     function handleTask(e){
//         setTask(e.target.value)
//     }
//   return (
//     <div>
//         <input type="text" placeholder='endtr the task' onChange={handleTask} value={task} />
//         <button onClick={addTask}>Add</button>
//         <ul>
//             {list.map((t,index)=>(
//                 <li key={index}>{t}</li>
//             ))}
//         </ul>
      
//     </div>
//   )
// }


// export default function Example(props) {
//   return (
//     <div>
//         <p>Name:{props.value.userName}</p>
//         <h5>age:{props.value.userAge}</h5>
      
//     </div>
//   )
// }





/////////////////////////////////////////////////////////////////////////////////

// import React, { useState } from 'react'

// export default function Example() {
//     const [isActive,setIsActive]=useState('')
//     function handleSetActive(){
//         setIsActive(!isActive)
//     }
//   return (
//     <div>
//         <h1>{isActive}</h1>
//         <input type="checkbox" checked={isActive} onChange={setIsActive} />
//         <button onClick={handleSetActive}>check</button>
      
//     </div>
//   )
// }
import React, { useState } from 'react'

export default function Example() {
    const [isActive,setActive]=useState('')
    function handleActive(){
        setActive(!isActive)
    }
  return (
    <div>
        <h1>{isActive}</h1>
        <input type="checkbox" checked={isActive} onChange={setActive}/>
        <button onClick={handleActive}>ok</button>
      
    </div>
  )
}





















































