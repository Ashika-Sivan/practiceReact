// import React from 'react'
// import Child from './Child'

// export default function Parent() {
//     const message='hello from parent'
//   return (
//     <div>
//         <Child text={message}/>
      
//     </div>
//   )
// }

////////////////////////////////////////////////////////////////////////////////////////////

// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const [text,setText]=useState('')
//   return (
//     <div>
//        <Child value={text} fun={setText}/>
      
//     </div>
//   )
// }

////////////////////////////////////////////////////////////////////

// import React, { useState } from 'react'
// import Child from './Child'

// export default function Parent() {
//     const [count,setCount]=useState(0)
//   return (
//     <div>
//       <Child value={count} update={setCount}/>
//     </div>
//   )
// }
// import React, { useState } from 'react'

// export default function Parent() {
//     const[checked,setChecked]=useState(false)
//     function handleChecked(e){
//         setChecked(e.target.checked)
//     }
//   return (
//     <div>
//         <input type="checkbox" onChange={handleChecked} />
//         <p>checked:{checked?'yes':'no'}</p>
      
//     </div>
//   )
// }

/////////////////////////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function Parent() {
//     const [gender,setGender]=useState('')
//     function handleSubmit(e){
//         setGender(e.target.value)
//     }
//   return (
//     <div>
//         <form action="">
//             <input type="radio" name='gender' value='male' onChange={handleSubmit} />male
//             <input type="radio" name='gender' value='female' onChange={handleSubmit} />female
//         </form>
//         <p>selected:{gender}</p>  
//     </div>
//   )
// }

// import React, { useState } from 'react'

// export default function Parent() {
//     const [isOpen,setIsOpen]=useState(false)
//     function toggle(){
//         setIsOpen(prev=>!prev)
//     }
//   return (
//     <div>
//         <button onClick={toggle}>{isOpen?'hide':'show'}</button>
//         {isOpen && <p>this is opened</p>}
      
//     </div>
//   )
// }
////////////////////////////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function Parent() {
//     const [isOn,setIsOn]=useState(false)
//     function handleClick(){
//         setIsOn(!isOn)
//     }
//   return (
//     <div>
//       <button onClick={handleClick}>{isOn?'on':'of'}</button>
//       {isOn && <p>button is on</p>}
//     </div>
//   )
// }

///////////////////////////////////////////////CHECK BOX ////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function Parent() {
//   const [check,setcheck]=useState(false)

//   return (
//     <div>
//       <input type="checkbox" onChange={()=>setcheck(!check)}  />
//       {check && <h2>hello i am here</h2>}
      
//     </div>
//   )
// }

/////////////////////////////////
// import React, { useState } from 'react'

// export default function Parent() {
//   const [loggedIn,setLoggedIn]=useState(false)
//   return (
//     <div>
//       <button onClick={()=>setLoggedIn(!loggedIn)}>{loggedIn?'logout':'login'}</button>
      
//     </div>
//   )
// }

//////////////////////////////////////////////////////////////////////////

// import React, { useState } from 'react'

// export default function Parent() {
//   const [togglePassword,setTogglePassword]=useState(false)
//   return (
//     <div>
//       <input type={togglePassword?'text':'password'} />
//       <button onClick={()=>setTogglePassword(!togglePassword)}>{togglePassword?'hide':'show'}</button>
      
//     </div>
//   )
// }
///////////////////////////////////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function Parent() {
//   const [theme,setTheme]=useState('dark')
//   return (
//     <div style={{backgroundColor:(theme==='dark'?'#967c7c':'#000')}}>
//       <button onClick={()=>setTheme(theme=='dark'?'light':'dark')}>Toggle Theme</button>
      
//     </div>
//   )
// }
//////////////////////////////////////////////
// import React, { useState } from 'react'

// export default function Parent() {
//   const [selected,setSelected]=useState([])
//   const fruits=['apple','orange','mango']
//   const handleFruit=(fruit)=>{
//     if(selected.includes(fruit)){
//       setSelected(selected.filter((x)=>x!==fruit))
//     }else{
//       selected([...selected,fruit])
//     }
//   }
//   return (
//     <div>
//       {fruits.map((fruit)=>(
//         <div key={fruit}>
//           <input type="checkbox" onChange={()=>handleFruit(fruit)}/>
//           {fruit}
//         </div>
//       ))}
      
//       <h3>selected:{selected.join(' ,')}</h3>
//     </div>
//   )
// }


// import React, { useState } from 'react'

// export default function Parent() {
//   const [liked,setLiked]=useState(false)
//   return (
//     <div>
//        <button onClick={()=>setLiked(!liked)}>{liked?'❤️ Liked':"♡ Like"}</button> 
//     </div>
//   )
// }

///////////////////////////////////////////////////////////////////////////


//render  props
import React, { useState } from 'react'

export default function Parent({render}) {
    const [pos,setPos]=useState({x:0,y:0})

    function hanldeMove(e){
        setPos({x:e.clientX,y:e.clienty})
    }
  return (
    <div onMouseMove={hanldeMove}>
        {render(pos)} 
    </div>
  )
}
