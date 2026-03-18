// import React, { useCallback, useState } from 'react'
// import { useMemo } from 'react'


// const Example1 = () => {
//     const [count,setCount] = useState(0)
//     const [text,setText]=useState('')

//     console.log('component rendered...');
    
//     const expensiveValue=useMemo(()=>{
//         console.log('calculating........')
//         for(let i=0;i<1000000;i++){}
//             return 100
        
//     },[count])

//   return (
//     <div>
//         <h1>Text:{text}</h1>
//         <input type="text" onChange={(e)=>setText(e.target.value)} />


//       <h1>use Memo</h1>
//       <h3>{count}</h3>
//       <h3>expensive value:{expensiveValue}</h3>
//       <button onClick={()=>setCount(count+1)}>+</button>
//     </div>
//   )
// }

// export default Example1

// import React, { useMemo, useState } from 'react'

// const example1 = () => {
//     const [count,setCount]=useState(0)
//     const [search,setSearch]=useState('')

//     console.log('component rendering......');

//     const numbers=Array.from({length:100000},(_,i)=>i)
//     const evenNumbers=useMemo(()=>{
//         console.log('calculating.......');
//         return numbers.filter(num=>num%2===0)   
//     },[search])
    
//   return (
//     <div>
//         <h1>useMemo-filtering example</h1>
//         <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} />
        
//         <h3>Count:{count}</h3>
//         <h2>Even numbers Count:{evenNumbers}</h2>
//         <button onClick={()=>setCount(count+1)}>+</button>
      
//     </div>
//   )
// }

// export default example1


// import React, { useCallback, useState } from 'react'
// import Child from './Child';

// const example1 = () => {
//     const [count,setCount]=useState(0)
//     console.log('compoenent rendered..');

//     const handleClick=useCallback(()=>{
//         console.log('button clicked');     
//     },[])
    
//   return (
//     <div>
//         <h1>count:{count}</h1>
//         <button onClick={()=>setCount(c=>c+1)}>+</button>
//         <Child value={handleClick}/>
      
//     </div>
//   )
// }

// export default example1



//child to parent
// import React, { useState } from 'react'
// import Child from './Child'

// export default function Example1() {
//     const [findData,SetfindData]=useState('')
//     function handleData(data){
//         SetfindData(data)
//     }
//   return (
//     <div>
//         <h1>parent Component</h1>
//         <p>recieved data:{findData}</p>
//         <Child sendData={handleData}/>
      
//     </div>
//   )
// }
