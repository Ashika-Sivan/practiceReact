// import React, { lazy, Suspense, useState } from 'react'
// import ChildA from './ChildA'
// import ChildB from './ChildB'
// const LazyOne=React.lazy(()=>import('./ChildA'))
// const LazyTwo=React.lazy(()=>import('./ChildB'))

// export default function ParentComp() {
//     const [comp,setComp]=useState('ChildA')

//   return (
//     <div>
//         <h1>thiiii</h1>
//         {
//             comp=='ChildA'&&
//             <Suspense fallback={<p>Loading..........</p>}>
//               <LazyOne/> 
//             </Suspense>
             
//         }
//         {
//             comp==='ChildB' &&
//             <Suspense fallback={<p>loading..</p>}>
//                  <LazyTwo/>
//             </Suspense>
           

//         }
//         <button onClick={()=>setComp((c)=>c==='ChildA'?'ChildB':'ChildA')}>ok</button>
      
//     </div>
//   )
// }
