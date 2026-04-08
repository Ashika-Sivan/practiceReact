// import React, { useState } from 'react'

// export default function Child({sendData}) {
//     const [name,setName]=useState('')
//   return (
//     <div>
//         <input type="text" onChange={(e)=>setName(e.target.value)} />
//         <button onClick={()=>sendData(name)}>send</button>
      
//     </div>
//   )
// }
/////////////////////////////////////////////////////////////////////////////////////
// import React from 'react'

// export default function Child({update}) {
//   return (
//     <div>
//         <button onClick={()=>update('hey this is me')}>send</button>
      
//     </div>
//   )
// }
////////////////////////////////////////////////////////////////////////

// import React, { useState } from 'react'

// export default function Child({update}) {
//     const [text,setText]=useState('')
//   return (
//     <div>
//         <input type="text" onChange={(e)=>setText(e.target.value)} />
//         <button onClick={()=>update(text)}>ok</button>
      
//     </div>
//   )
// }

/////////////////////////////////////////////////////////////////////////////////////////

// import React from 'react'

// export default function Child({increment}) {
//   return (
//     <div>
//         <button onClick={increment}>inc</button>
      
//     </div>
//   )
// }

//////////////////////////////////////////////////////////////////////////////
// import React from 'react'

// export default function Child({sendData}) {
//   return (
//     <div>
//         <button onClick={()=>sendData('hey this is me')}>send</button>
      
//     </div>
//   )
// }
//////////////////////////////////////////////////////////////al

// import React from 'react'

// export default function Child({updateCount}) {
//   return (
//     <div>
//         <button onClick={()=>updateCount('increment')}>inc</button>
//         <button onClick={()=>updateCount('decrement')}>DEC</button>
      
//     </div>
//   )
// }
////////////////////////////////////////////////////////////////////////
// import React from 'react'

// export default function Child({sendText}) {

//   return (
//     <div>
//         <input type="text" onChange={(e)=>sendText(e.target.value)} />
      
//     </div>
//   )
// }
////////////////////////////////////////////////////////////////////////////////
// import React from 'react'

// export default function Child({passData}) {
//   return (
//     <div>
//         <button onClick={()=>passData('hey this is me')}>send</button>
      
//     </div>
//   )
// }

/////////////////////////////////////////////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function Child({passData}) {
//     const [data,setData]=useState('')
//     // function handling(){
//     //     setData(passData)
//     // }

//   return (
//     <div>
//         <input type="text" value={data} onChange={(e)=>setData(e.target.value)}/>
//         <button onClick={()=>passData(data)}>handle</button>
      
//     </div>
//   )
// }


// import React, { useState } from 'react'

// export default function Child({add,ded}) {
  
//   return (
//     <div>
//         <button onClick={add}>add</button>
//         <button onClick={ded}>neg</button>
//     </div>
//   )
// }


/////////////////////////////////////PRACTICING FROM THE START//////////////////////////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function Child({send}) {
//     const [inputing,setInputing]=useState('')
//   return (
//     <div>
//       <input type="text" onChange={(e)=>setInputing(e.target.value)} />
//        <button onClick={()=>send(inputing)}>ok</button>
//     </div>
//   )
// }
//********************************************************************************************************* */
// import React from 'react'

// export default function Child({send}) {
//   return (
//     <div>
//         <button onClick={send}>inc</button>
      
//     </div>
//   )
// }
/////////////////////////////////////////////////////////////////////
// import React from 'react'

// export default function Child({send,currentStatus}) {
//     function handleClick(){
//         send(!currentStatus)
//     }

//   return (
//     <div>
//         <button onClick={handleClick}>{currentStatus?'TURN OFF':'TURN ON'}</button>
      
//     </div>
//   )
// }
////////////////////////
// import React, { useState } from 'react'

// export default function Child({send}) {
//     const [text,setText]=useState('')
//     function handleText(e){
//         setText(e.target.value)
//     }

//     function addItems(){
//         send(text)
//         setText('')
//     }
//   return (
//     <div>
//         <input type="text" name="" value={text} onChange={handleText} placeholder='add an item' />
//         <button onClick={addItems}>add</button>
      
//     </div>
//   )
// }
//eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee
// import React from 'react'

// export default function Child({item,index,onDelete}) {
//   return (
//     <div>
//         <span>{item}</span>
//         <button onClick={()=>onDelete(index)}>delete</button>
      
//     </div>
//   )
// }
//////////////////////////////////////////////////////////
import React, { useState } from 'react'

export default function Child({send}) {
    const [form ,setForm]=useState({
        name:'',
        email:''
    })
    
    function handlesubmit(e){
        send(form)
        setForm({name:'',email:''})
    }
                        

  return (
   <form onSubmit={send}>
    <input type="text" value={form.name} onChange={(e)=>setName(e.target.name)} placeholder='enter name' />
    <input type="email" value={form.email} onChange={(e)=>setEmail(e.target.email)} placeholder='enter email'/>

   </form>
  )
}

////////////////////////////////////////////
