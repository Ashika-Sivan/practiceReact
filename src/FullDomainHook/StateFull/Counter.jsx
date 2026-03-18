// import React, { useState } from 'react'

// export default function Counter() {
//     const [count,setCount]=useState(0)
//   return (
//     <div>
//         <h1>{count}</h1>
//         <button onClick={()=>setCount(count+1)}>+</button>
//         <button onClick={()=>setCount(count-1)}>-</button>
//         <button onClick={()=>setCount(0)}>Reset</button>
      
//     </div>
//   )
// }
///////////////////////////////////////////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function counter() {
//     const [show,setShow]=useState(false)
//   return (
//     <div>
//         <input type={show?'text':'password'} />
//         <button onClick={()=>setShow(!show)}>{show?'hide':'show'}</button>
      
//     </div>
//   )
// }

////////////////////////////////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function counter() {
//     const [text,setText]=useState('')
//     const [items,setItems]=useState([])
//     const [editItem,setEditItem]=useState('')
//     const [theme,setTheme]=useState('dark')

//     function addItem(){
//         setItems((prev)=>[...prev,text])
//         setText('')
//     }

//     function removeItem(index){
//         setItems((prev)=>prev.filter((_,i)=>i!==index))
//     }

//     function toggleTheme(){
//         setTheme(prev=>prev==='dark'?'light':'dark')
//     }
  
//   return (
//     <div style={{backgroundColor:theme==='dark'?'#423434':'#fff'}}>
    
//         <button onClick={toggleTheme}>{theme==='dark'?'light':'dark'}</button>
//         <h1>Todo App</h1>
//         <input type="text" value={text} onChange={(e)=>setText(e.target.value)} />
//         <button onClick={addItem}>Add</button>

//         <ul>
//             {items.map((item,index)=>(
//                 <li key={index}>{item}
//                 <button onClick={()=>removeItem(index)}>remove</button>
//                 </li>

//             ))}
//         </ul>
      
//     </div>
//   )
// }
//////////////////////////////////////////////////////////////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function counter() {
//    const [isOpen,setIsOpen]=useState(false)
//    function toggle(){
//     setIsOpen((prev)=>!prev)
//    }

//   return (
//     <div>
//         <button onClick={toggle}>{isOpen?'hide':'show'}</button>
//         {isOpen&& <p>this is open</p>}
      
//     </div>
//   )
// }


// import React, { useState } from 'react'

// export default function Counter() {
//     const [isOn,setIsOn]=useState(false)

//     const handleClick=()=>{
//         setIsOn(!isOn)
//     }
//   return (
//     <div>
//         <button onClick={handleClick}>{isOn?'On':'Off'}</button>
//         {isOn && <p>Button is On</p>}
      
//     </div>
//   )
// }


//toggle check box
// import React, { useState } from 'react'

// export default function Counter() {
//     const [isOn,setIsOn]=useState(false)
//     function handleCheckBox(e){
//         setIsOn(e.target.checked)
//     }

//   return (
//     <div>
//         <input type="checkbox" checked={isOn} onChange={handleCheckBox} />
//         <p>{isOn?'ON':'OF'}</p>
      
//     </div>
//   )
// }


///////////////////////////////////////////////////////////////////////////////////

import React, { useState } from 'react'
 const countryCityData={
        India: ["Delhi", "Mumbai", "Bangalore", "Kochi"],
        USA: ["New York", "Los Angeles", "Chicago"],
        UK: ["London", "Manchester", "Liverpool"],
    }


export default function counter() {

        const [country,setCountry]=useState('')
        const [city,setCity]=useState('')

    const handleCountry=(e)=>{
        setCountry(e.target.value)
        setCity('')
    }
  return (
    <div>
        <h1>Nested DropDown</h1>
        <select value={country} onChange={handleCountry}></select>
        <option value="">Select Country</option>
        {Object.keys()}
      
    </div>
  )
}
