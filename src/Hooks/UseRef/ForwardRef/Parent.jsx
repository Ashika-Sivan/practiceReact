// import React, { useState } from 'react'

// export default function Parent() {
//     const [email,setEmail]=useState('')
//     const [error,setError]=useState('')

//     function handleSubmit(e){
//         e.preventDefault(e)

//         if(!email.includes('!@')){
//             setError('invalid email')
//         }else{
//             setError('')
//             alert('login successfully')
//         }
//     }
//   return (
//     <div>
//         <form onSubmit={handleSubmit}>
//             <input type="text" onChange={(e)=>setEmail(e.target.value)} placeholder='enter here' />
//             <button type='submit'>login</button>
//             {error && <p style={{color:'red'}}>{error}</p>}
//         </form>
      
//     </div>
//   )
// }
