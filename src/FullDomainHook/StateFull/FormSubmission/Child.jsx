// import React, { useState } from 'react'

// export default function Child({passToChild}) {
//     const [name,setName]=useState('')
//     const [email,setEmail]=useState('')

//    const handleFormData=(e)=>{
//     e.preventDefault()
//     passToChild({name,email})
//     setName('')
//     setEmail('')
//    }

//   return (
//     <div>
//         <form action="" onSubmit={handleFormData}>
//             <input type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder='enter name' />
//             <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)}  placeholder='enter email'/>
//             <button type='submit'>Submit</button>
//         </form>
      
//     </div>
//   )
// }
