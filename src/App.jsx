// // // // import React, { useState } from 'react'
// // // // import Example from './Hooks/UseState/Example'

// // import Button from "./HOC/Button";
// // import Hello from "./HOC/Hello";
// // import UserCard from "./HOC/UserCard";
// // import WithBorder from "./HOC/WithBorder";


// // // export default function App() {
// // //     const [text,setText]=useState('')
// // //     function handleText(e){
// // //       setText(e.target.value)
// // //     }
// // //   return (
// // //     <div>
// // //       <Example value={{text,handleText}}/>
// // //     </div>
// // //   )
// // // }
// // /////////////////////////////////////////////



// // //Prent to child

// // // import React, { useState } from 'react'
// // // import Example from './Hooks/UseState/Example'

// // // export default function App() {
// // //   const [text,setText]=useState('')
// // //   function handleText(e){
// // //     setText(e.target.value)
// // //   }
// // //   return (
// // //     <div>
// // //       <Example value={{text,handleText}}/>

// // //     </div>
// // //   )
// // // }
// // /////////////CONDITIONAL RENDERING////////////////////////////////////////////

// // // import React, { useState } from 'react'
// // // import Start from './Hooks/UseState/Start'
// // // import Example from './Hooks/UseState/Example'

// // // export default function App() {
// // //   const [show,setshow]=useState(true)

// // //   return (
// // //     <div>
// // //       {show?<Example/>:<Start/>}
// // //       <button onClick={()=>setshow(!show)}>Ok</button>

// // //     </div>
// // //   )
// // // }

// // ////////////////////////////////////////////////////////////


// // // import React, { useState } from 'react'
// // // import Example from './Hooks/UseState/Example'
// // // import Profile from './profile/Profile'

// // // export default function App() {
// // //     const [show,setShow]=useState(true)
// // //   return (
// // //     <div>
// // //         {show?<Example/>:<Profile/>}
// // //         <button onClick={()=>setShow(!show)}>ok</button>

// // //     </div>
// // //   )
// // // }


// // //////////////////////////////////////////////////////////////////////



// // // import React, { useState } from 'react'
// // // import Example from './Hooks/UseState/Example'

// // // export default function App() {
// // //   const [text,setText]=useState('')
// // //   function handleSetText(data){
// // //     setText(data)

// // //   }
// // //   return (
// // //     <div>
// // //       <h1>parent</h1>
// // //       <h1>{text}</h1>
// // //       <Example sendToParent={handleSetText} />

// // //     </div>
// // //   )
// // // }




// // //////////////////////////Conditional Rendering MTHOD 2/////////////////////////////////////////

// // // import React, { useState } from 'react'
// // // import Example from './Hooks/UseState/Example'
// // // import Start from './Hooks/UseState/Start'

// // // function App() {
// // //   const [comp,setComp]=useState('comp1')
// // //   function handle(){
// // //     setComp(comp==='comp1' ? 'comp2' : 'comp1')
// // //   }
// // //   return (
// // //     <div>
// // //       <h2>{comp}</h2>
// // //       <button onClick={handle}>click</button>

// // //     {
// // //      ( comp==='comp1' && <Example/>) 
// // //     }
// // //     { 
// // //       (comp==='comp2' && <Start/> )
// // //     }

// // //     </div>
// // //   )
// // // }



// // // import React, { useEffect, useState } from 'react'
// // // import Example from './Hooks/UseState/Example'
// // // import Profile from './profile/Profile'

// // // export default function App() {
// // //   const [comp,setComp]=useState('comp1')
// // //   function handleComp(){
// // //     setComp('comp'==='comp1'?'comp2':'comp1')
// // //   }
// // //   return (
// // //     <div>
// // //       <h2>{comp}</h2>
// // //       <button onClick={handleComp}>OK</button>
// // //       {('comp'==='comp1' && <Example/>)}
// // //       {('comp'==='comp2' && <Profile/>)}

// // //     </div>
// // //   )
// // // }




// // // ==================================================
// // // import React,{useEffect, useState} from 'react'

// // // function App() {
// // //     let[count,setCount]=useState(0)
// // //     useEffect(() => {
// // //         console.log('count is ',count)
// // //     return () => {
// // //         console.log('unmounted');
// // //     };
// // // });

// // //   return (
// // //     <div>
// // //       <h2>{count}</h2>
// // //       <button onClick={()=>setCount(p=>p+1)}>change</button>
// // //     </div>
// // //   )
// // // }

// // // export default App

// // /////////////////////////////////////////////////////////////////////

// // // import React from 'react'
// // // import Profile from './profile/Profile'


// // // export default function App() {
// // //   const data=[
// // //     {id:1,name:'Leanne Graham',email:'leanne@gmail.com'},
// // //     {id:2,name:'Ervin Howell',email:'erwin@gmail.com'}
// // //   ]
// // //   return (
// // //     <div className='container'>
// // //       {data.map((user)=>(
// // //         <Profile
// // //         key={user.id}
// // //         name={user.name}
// // //         email={user.email}
// // //         />
// // //       ))}

// // //     </div>
// // //   )
// // // }
// // ////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // import React,{useState,useEffect} from 'react'

// // // export default function App() {
// // //   const [resourceType,setResourceType]=useState('posts')

// // //   console.log('render')
// // //   useEffect(()=>{
// // //     console.log('resource type chenged');

// // //   },[resourceType])
// // //   return (
// // //     <div>
// // //       <h1>{resourceType}</h1>
// // //       <button onClick={()=>setResourceType('Posts')}>Posts</button>
// // //       <button onClick={()=>setResourceType('users')}>Users</button>
// // //       <button onClick={()=>setResourceType('Comments')}>Comments</button>
// // //     </div>
// // //   )
// // // }

// // //////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // import React ,{useState,useEffect,useRef}from 'react'

// // // export default function App() {
// // //   const [name,setName]=useState('')
// // //   const renderCount=useRef(1)


// // //   useEffect(()=>{
// // //     renderCount.current=renderCount.current+1
// // //   })
// // //   return (
// // //     <div>
// // //       <input value={name} onChange={e=>setName(e.target.value)} />
// // //       <div>My name is {name}</div>
// // //       <div>I rendered {renderCount.current} times</div>

// // //     </div>
// // //   )
// // // }
// // /////////////////////////////////////USEREF//////////////////////////////////////////////////

// // // import React, { useRef } from 'react'

// // // export default function App() {
// // //   const inputRef=useRef()
// // //   function handleClick(){
// // //     inputRef.current.focus()

// // //   }
// // //   return (
// // //     <div>
// // //       <input ref={inputRef} />
// // //       <button onClick={handleClick}>Focus Input</button>

// // //     </div>
// // //   )
// // // }
// // ///////////////////////////////////////////////////////////
// // //tracting previous value
// // // import React, { useState,useEffect, useRef } from 'react'

// // // export default function App() {
// // //   const [count,setCount]=useState(0)
// // //   const prevCountRef=useRef();

// // //   useEffect(()=>{
// // //     prevCountRef.current=count
// // //   },[count])
// // //   return (
// // //     <div>
// // //       <h2>Current:{count}</h2>
// // //       <h2>Previous:{prevCountRef.current}</h2>
// // //       <button onClick={()=>setCount(count+1)}>Increase</button>

// // //     </div>
// // //   )
// // // }

// // // import React, { useState,useRef } from 'react'

// // // export default function App() {
// // //   const [time,setTime]=useState(0);
// // //   const timerRef=useRef(null);

// // //   function startTimer(){
// // //     timerRef.current=setInterval(()=>{
// // //       setTime(t=>t+1)
// // //     },1000)
// // //   }

// // //   function stopTimer(){
// // //     clearInterval(timerRef.current)
// // //     timerRef.current=null
// // //   }
// // //   return (
// // //     <div>
// // //       <h1>Timer:{time}s</h1>
// // //       <button onClick={startTimer}>Start</button>
// // //       <button onClick={stopTimer}>stop</button>

// // //     </div>
// // //   )
// // // }

// // /////////////////////////////////////////////////////////////////////////////////
// // // import React,{useRef} from 'react'

// // // export default function App() {
// // //   const inputRef=useRef(null)
// // //   function handleFocus(){
// // //     inputRef.current.focus();
// // //   }
// // //   return (
// // //     <div>
// // //       <input type="text"ref={inputRef} placeholder='enter the name' />
// // //       <button onClick={handleFocus}>Focus Input</button>

// // //     </div>
// // //   )
// // // }
// // /////////////////////////////////////////////////////////////////////
// // // import React, { useRef, useState } from 'react'

// // // export default function App() {
// // //   const [value,setValue]=useState(0)
// // // const countRef=useRef(0)

// // // function HandleValue(){
// // //   setValue(value+1)
// // //   countRef.current++
// // //    console.log('ref val',countRef.current);
// // // }
// // //   return (
// // //     <div>
// // //       {/* <p>{value}</p> */}
// // //       <p>{countRef.current}</p>
// // //       <button onClick={HandleValue}>Increment</button>

// // //     </div>
// // //   )
// // // }
// // //////////////////////////////////////////////////////////////////////////

// // // import React, { useRef } from 'react'

// // // export default function App() {
// // //   const countRef=useRef(0);
// // //   const increment=()=>{
// // //     countRef.current++;
// // //     console.log(countRef.current)
// // //   }
// // //   return (
// // //     <div>
// // //       {/* <p>{countRef.current}</p> */}
// // //       <button onClick={increment}>Increase(check console)</button>

// // //     </div>
// // //   )
// // // }

// // //////////////////////////////////////////////////////////////////////
// // // import React, { useEffect } from 'react'

// // // export default function App() {
// // //   const inputRef=useRef();

// // //  useEffect(()=>{
// // //   inputRef.current.focus()
// // //  })
// // //   return (

// // //     <div>
// // //       <input type="text" ref={inputRef} />
// // //     </div>
// // //   )
// // // }

// // ///////////////////////////////////////////////////////////////////////////////////////////////////////
// // // import React, { useEffect, useState } from 'react';
// // // import Profile from './profile/Profile';

// // // export default function App() {
// // //   const [count, setCount] = useState(1); // FIX #1
// // //   const [user, setUser] = useState(null);
// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState('');

// // //   useEffect(() => {
// // //     async function fetchUser() {
// // //       setLoading(true);
// // //       setError('');
// // //       setUser(null);

// // //       try {
// // //         const res = await fetch(
// // //           `https://jsonplaceholder.typicode.com/users/${count}`
// // //         );

// // //         if (!res.ok) throw new Error('User not found');

// // //         const data = await res.json();
// // //         setUser(data);
// // //       } catch (err) {
// // //         setError(err.message);
// // //       }

// // //       setLoading(false);
// // //     }

// // //     fetchUser();
// // //   }, [count]);

// // //   return (
// // //     <div className="app-container">
// // //       <h1 className="counter-value">{count}</h1>

// // //       {loading && <p style={{ color: "blue" }}>Loading...</p>}
// // //       {error && <p style={{ color: "red" }}>{error}</p>}
// // //       {user && <Profile user={user} />}

// // //       <button onClick={() => setCount(prev => prev + 1)}>+</button>
// // //       <button onClick={() => setCount(prev => (prev > 1 ? prev - 1 : 1))}>-</button>
// // //     </div>
// // //   );
// // // }
// // ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// // // import React from 'react'
// // // import Example from './Hooks/UseState/Example'

// // // export default function App() {
// // //   return (
// // //     <div>
// // //       <Example username="ashika"/>

// // //     </div>
// // //   )
// // // }
// // //////////////////////////////////////////////
// // // import React, { useState } from 'react'
// // // import Example from './Hooks/UseState/Example'

// // // export default function App() {
// // //     const [text,setText]=useState('')
// // //     function handleText(data){
// // //         setText(data)
// // //     }
// // //   return (
// // //     <div>
// // //         <h1>Parent</h1>
// // //       <h1>{text}</h1>
// // //       <Example sendToParent={handleText}/>
// // //     </div>
// // //   )
// // // }
// // //////////////////////////////////////////////////////////////
// // // import React, { useState } from 'react'

// // // export default function App() {
// // //     const [num1,setNum1]=useState(0)
// // //     const [num2,setNum2]=useState(0)
// // //     function findSum(){
// // //         if(Number(num2)!==0){
// // //             setNum1(Number(num1)/Number(num2))

// // //         }

// // //     }
// // //   return (
// // //     <div>
// // //         <h1>{num1}</h1>
// // //         <input type="text" onChange={(e)=>setNum1(e.target.value)} />
// // //         <input type="text" onChange={(e)=>setNum2(e.target.value)} />
// // //         <button onClick={findSum}>Sum</button>

// // //     </div>
// // //   )
// // // }

// // ///////////////////////////////////////////////////////////////////////////////////////////
// // // import React, { useState } from 'react'

// // // export default function App() {
// // //     const [text1,setText1]=useState('')
// // //     const [text2,setText2]=useState('')
// // //     const isMatch=text1===text2
// // //   return (
// // //     <div>
// // //         {text1&&text2?(
// // //             text1===text2?<p>both input match</p>:<p>Both input not match</p>
// // //         ):null}
// // //         <input type="text" onChange={(e)=>setText1(e.target.value)} />
// // //         <input type="text" onChange={(e)=>setText2(e.target.value)} />
// // //     </div>
// // //   )
// // // }
// // /////////////////////////////////////////////////////////////////////////////////
// // // import React, { useEffect, useState } from 'react'

// // // export default function App() {
// // //     const [w,setWidth]=useState(window.innerWidth)
// // //     function handleWidth(){
// // //         setWidth(window.innerWidth)
// // //     }
// // //     useEffect(()=>{
// // //         window.addEventListener('resize',handleWidth)
// // //         return()=>{
// // //             window.removeEventListener('resize',handleWidth)
// // //         }
// // //     })
// // //   return (
// // //     <div>
// // //         <h1>{w}</h1>

// // //     </div>
// // //   )
// // // }

// // // import React, { useEffect, useState } from 'react'

// // // export default function App() {
// // //     const [count,setCount]=useState(0)
// // //     const[running,setRunning]=useState(false)
// // //     useEffect(()=>{
// // //         let timer
// // //       if(running){
// // //           timer=setInterval(()=>{
// // //             setCount((count)=>count+1)
// // //         },1000)
// // //       }
// // //         return()=>clearInterval(timer)

// // //     },[running])
// // //   return (
// // //     <div>
// // //         <h1>{count}</h1>
// // //         <button onClick={()=>setRunning(true)}>Start</button>
// // //         <button onClick={()=>setRunning(false)}>Stop</button>
// // //         <button onClick={()=>setCount(0)}>Reset</button>
// // //     </div>
// // //   )
// // // }







// // // import React from 'react'

// // // export default function App() {
// // //   const title=['home','about','contact']
// // //   return (
// // //     <div>
// // //       {title.map((title)=>(
// // //         <h1 style={{color:'blue',margin:"10px 0"}}>{title}</h1>

// // //       ))}

// // //     </div>
// // //   )
// // // }

// // // import React, { useEffect, useState } from 'react'

// // // export default function App() {
// // //   const [users,setUsers]=useState([])
// // //   useEffect(()=>{
// // //    fetch("https://jsonplaceholder.typicode.com/users")
// // //    .then(res=>res.json())
// // //    .then(data=>setUsers(data))

// // //   },[])
// // //   return (
// // //     <div>
// // //       <h2>User List</h2>
// // //       {users.map(item=>(
// // //         <p key={item.id}>{item.name}</p>
// // //       ))}
// // //     </div>
// // //   )
// // // }



// // // import React, { useState } from 'react'
// // // import Example from './Hooks/UseState/Example'

// // // export default function App() {
// // //   const [text,setText]=useState('')
// // //   function handleText(data){
// // //     setText(data)
// // //   }
// // //   return (
// // //     <div>
// // //       <h1>parent</h1>
// // //       <h2>{text}</h2>
// // //       <Example sendData={handleText}/>

// // //     </div>
// // //   )
// // // }

// // // import React ,{useState}from 'react'

// // // export default function App() {
// // //     const [task,setTask]=useState('')
// // //     const [list,setList]=useState([])
// // //     function addTask(){
// // //         setList((l)=>[...l,task])
// // //         setTask('')
// // //     }
// // //     function handleTask(e){
// // //         setTask(e.target.value)
// // //     }

// // //     function remove(indix){
// // //       setList((l)=>l.filter((_,index)=>index!==i))
// // //     }
// // //   return (
// // //     <div>
// // //         <input type="text" placeholder='endtr the task' onChange={handleTask} value={task} />
// // //         <button onClick={addTask}>Add</button>
// // //         <ul>
// // //             {list.map((t,index)=>(
// // //                 <li key={index}>{t}</li>
// // //             ))}
// // //         </ul>

// // //     </div>
// // //   )
// // // }

// // // import React from 'react'
// // // import Example from './Hooks/UseState/Example'
// // // export default function App() {
// // //   const userName='ashika'
// // //   const userAge=22
// // //   return (
// // //     <div>
// // //      <h1>parent component</h1>
// // //      <Example  value={{userName,userAge}}/>

// // //     </div>
// // //   )
// // // }
// // // import React, { useEffect, useState } from 'react'

// // // export default function App() {
// // //   const [post,setPost]=useState([])
// // //   useEffect(()=>{
// // //     async function loadData(){
// // //       const res=await fetch('https://jsonplaceholder.typicode.com/posts')
// // //       const data=await res.json()
// // //       setPost(data.slice(0,5))
// // //     }
// // //     loadData()
// // //   },[])
// // //   return (
// // //     <div>
// // //       <h1>fetching the api</h1>
// // //       {post.map((pr)=>(
// // //         <p key={pr.id}>{pr.title}</p>
// // //       ))}

// // //     </div>
// // //   )
// // // }
// // // import React, { useEffect, useState } from 'react'

// // // export default function App() {
// // //   const [time,setTime]=useState(0)
// // //   const [running,setRunning]=useState(false)
// // //   useEffect(()=>{
// // //     let timer
// // //     if(running){
// // //       timer=setInterval(()=>{
// // //         setTime(time=>time+1)
// // //       },1000)
// // //     }
// // //     return()=>clearInterval(timer)
// // //   },[running])
// // //   return (
// // //     <div>
// // //       <h1>{time}</h1>
// // //       <button onClick={()=>setRunning(true)}>start</button>
// // //       <button onClick={()=>setTime(0)}>Reset</button>
// // //       <button onClick={()=>setRunning(false)}>stop</button>

// // //     </div>
// // //   )
// // // }





// // // import React from 'react'

// // // export default function App() {
// // //   const arr=['ashika','ashik','nandu','belwin']
// // //   return (
// // //     <div>
// // //       <ul>
// // //         {arr.map((i,index)=>(
// // //           <li key={index}>{i}</li>
// // //         ))}
// // //       </ul>
// // //     </div>
// // //   )
// // // }



// // /////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// // // import React, { useState } from 'react'

// // // export default function App() {
// // //   const [num1,setNum1]=useState(0)
// // //   const [num2,setNum2]=useState(0)
// // //   const [result,setResult]=useState(0)

// // //   function addTwoNumber(){
// // //     setResult(Number(num1)+Number(num2))
// // //   }
// // //   return (
// // //     <div>
// // //       <h1>Adding 2 number</h1>
// // //       <h3>{result}</h3>
// // //       <input type="text" onChange={(e)=>setNum1(e.target.value)} />
// // //       <input type="text" onChange={(e)=>setNum2(e.target.value)} />
// // //       <button onClick={addTwoNumber}>Add</button>

// // //     </div>
// // //   )
// // // }




// // // import React, { useState } from 'react'

// // // export default function App() {
// // //   const [text1,setText1]=useState('')
// // //   const [text2,setText2]=useState('')
// // //   const [result,setResult]=useState('')

// // //   function checkMatch(){
// // //     if(text1===text2){
// // //       setResult('both are match')
// // //     }else{
// // //       setResult('both are not match')
// // //     }
// // //   }
// // //   return (
// // //     <div>
// // //       <h3>{result}</h3>
// // //       <input type="text" value={text1} onChange={(e)=>setText1(e.target.value)} />
// // //       <input type="text" value={text2} onChange={(e)=>setText2(e.target.value)} />
// // //       <button onClick={checkMatch}>Check</button>

// // //     </div>
// // //   )
// // // }

// // ////////////////////////////////////////////////////

// // // import React from 'react'

// // // export default function App() {
// // //   const users=[
// // //     { id: 1, name: "Ashika", age: 21 },
// // //     { id: 2, name: "Jin", age: 30 },
// // //     { id: 3, name: "RM", age: 29 } 
// // //   ]
// // //   return (
// // //     <div>

// // //       <h2>User List</h2>
// // //       {users.map((user)=>(
// // //         <div key={user.id}>
// // //           <h3>Name:{user.name}</h3>
// // //           <h3>Age:{user.age}</h3>
// // //         </div>
// // //       ))}

// // //     </div>
// // //   )
// // // }

// // ///////////////////////////////////////////////////////////

// // // import React from 'react'

// // // export default function App() {
// // //    const users = [
// // //     { id: 1, name: "Ashika", age: 21 },
// // //     { id: 2, name: "Jin", age: 30 },
// // //     { id: 3, name: "RM", age: 29 }
// // //   ];

// // //    const titleStyle = {
// // //     color: "blue",
// // //     fontWeight: "bold",
// // //     fontSize: "20px",
// // //     marginBottom: "5px"
// // //   }


// // //   return (
// // //     <div>

// // //       <h2>User List</h2>
// // //       {users.map((user)=>(
// // //         <div key={user.id}>
// // //           <h3 style={titleStyle}>Name:{user.name}</h3>
// // //           <p>Age:{user.age}</p>
// // //         </div>
// // //       ))}

// // //     </div>
// // //   )
// // // }

// // // import React, { useEffect, useState } from 'react'

// // // export default function App() {
// // //   const [data,setData]=useState([])

// // //   useEffect(()=>{
// // //     fetch('https://jsonplaceholder.typicode.com/users')
// // //     .then((res)=>res.json())//convert response to json
// // //     .then((users)=>setData(users))//save data in state
// // //     .catch((err)=>console.log(err)
// // //     )
// // //   },[])
// // //   return (
// // //     <div>
// // //       <h2>User list</h2>
// // //       {data.map((d)=>(
// // //         <div key={d.id}>
// // //           <h3>UserName:{d.name}</h3>
// // //           <h4>UserEmail:{d.email}</h4>
// // //         </div>
// // //       ))}

// // //     </div>
// // //   )
// // // }


// // // import React, { useState } from 'react'

// // // export default function App() {
// // //   const [task,setTask]=useState('')
// // //   const [list,setList]=useState([])
// // //   const [editIndex,setEditIndex]=useState(null)
// // //   const [editText,setEditText]=useState('')
// // //   function addTask(){
// // //     setList((l)=>[...l,task])
// // //     setTask('')
// // //   }

// // //   function handleTask(e){
// // //     setTask(e.target.value)
// // //   }

// // //   function deleteTask(index){
// // //     const updatedTask=list.filter((_,i)=>i!==index)
// // //     setList(updatedTask)
// // //   }


// // //   function startEdit(index){
// // //     setEditIndex(index)
// // //     setEditText(list[index])

// // //   }

// // //   function saveEdit(){
// // //     const updatedList=list.map((item,i)=>i===editIndex?editText:item)
// // //     setList(updatedList)
// // //     setEditIndex(null)
// // //     setEditText('')
// // //   }

// // //   return (
// // //     <div>
// // //       <h3>{task}</h3>
// // //       <input type="text" onChange={handleTask} />
// // //       <button onClick={addTask}>Add</button>

// // //       <ul>

// // //         {list.map((i,index)=>(
// // //           <li key={index}>
// // //             {editIndex===index}
// // //             {i}

// // //           <button onClick={()=>deleteTask(index)}>Delete</button>
// // //           </li>

// // //         ))}
// // //       </ul>


// // //     </div>
// // //   )
// // // }

// // ///////////////////////////////////////////////////////////////////////////
// // // import React,{useRef} from 'react'

// // // export default function App() {
// // //   const inputRef=useRef(null)

// // //   function focusInput(){
// // //     inputRef.current.focus()
// // //   }
// // //   return (
// // //     <div>
// // //       <input type="text" ref={inputRef} placeholder='type here' />
// // //       <button onClick={focusInput}>Focus</button>
// // //     </div>
// // //   )
// // // }



// // /////////////store a value without re render//////////////////////

// // // import React, { useState,useRef } from 'react'

// // // export default function App() {
// // //   const [render,setRender]=useState(0)
// // //   const inputRef=useRef(0);

// // //   function increment(){

// // //     inputRef.current++;
// // //     console.log(inputRef.current);

// // //   }
// // //   return (
// // //     <div>
// // //       <h3>Ref count:{inputRef.current}</h3>
// // //       <p>{render}</p>
// // //       <button onClick={increment}>Increment Ref</button>
// // //       <button onClick={()=>{
// // //          console.log(`renderd ${render} times`)
// // //           setRender(r=>r+1)}
// // //       }>Rerender</button>

// // //     </div>
// // //   )
// // // }




// // // import React, { useEffect, useState } from 'react'

// // // export default function App() {
// // //     const [w,setWidth]=useState(window.innerWidth)
// // //     function handleWidth(){
// // //         setWidth(window.innerWidth)
// // //     }
// // //     useEffect(()=>{
// // //         window.addEventListener('resize',handleWidth)
// // //         return()=>{
// // //             window.removeEventListener('resize',handleWidth)
// // //         }
// // //     })
// // //   return (
// // //     <div>
// // //         <h1>{w}</h1>

// // //     </div>
// // //   )
// // // }


// // // import React, { useEffect, useState } from 'react'

// // // export default function App() {
// // //     const [text,showMessage]=useState(true)
// // //     useEffect(()=>{
// // //         let timer=setInterval(()=>{
// // //             showMessage(false)

// // //         },3000)
// // //         return ()=>clearInterval(timer)

// // //     },[])
// // //   return (
// // //     <div>
// // //         {showMessage && 'welcom to ashika'}

// // //     </div>
// // //   )
// // // }


// // ////////////////////////////////////////////////////////////////////




// // // import React, { useState } from "react";

// // // export default function App() {
// // //   const [num, setNum] = useState(1);

// // //   function slowSquare(n) {
// // //     // heavy calculation (freezes UI)
// // //     let total = 0;
// // //     for (let i = 0; i < 400000000; i++) {
// // //       total += i;
// // //     }
// // //     return n * n;
// // //   }

// // //   const result = slowSquare(num);

// // //   return (
// // //     <div>
// // //       <h1>Result: {result}</h1>
// // //       <input
// // //         type="number"
// // //         value={num}
// // //         onChange={(e) => setNum(Number(e.target.value))}
// // //       />
// // //     </div>
// // //   );
// // // }



// // // import React, { useState, useMemo } from "react";

// // // export default function App() {
// // //   const [num, setNum] = useState(1);

// // //   function slowSquare(n) {
// // //     let total = 0;
// // //     for (let i = 0; i < 400000000; i++) {
// // //       total += i;
// // //     }
// // //     return n * n;
// // //   }

// // //   // Memoized result
// // //   const result = useMemo(() => slowSquare(num), [num]);

// // //   return (
// // //     <div>
// // //       <h1>Result: {result}</h1>

// // //       <input
// // //         type="number"
// // //         value={num}
// // //         onChange={(e) => setNum(Number(e.target.value))}
// // //       />
// // //     </div>
// // //   );
// // // }




















// // // import React, { useState } from 'react'

// // // export default function App() {
// // //   const [product,setProduct]=useState([])
// // //   const [show,setShow]=useState([])
// // //   function handleProduct(){
// // //     fetch('https://fakestoreapi.com/products')
// // //     .then((res)=>res.json())
// // //     .then((res)=>setProduct(res))
// // //   }
// // // console.log(product)
// // //   function handleShow(e){
// // //     let value=product.filter((item)=>item.id==e)
// // //     setShow(value)
// // //   }


// // //   return (
// // //     <div>
// // //       {product.map((item)=>(
// // //         <div>
// // //           <li><img src={item.image} alt="" /></li>
// // //         <button onClick={()=>handleShow(item.id)}>ATC</button>
// // //         </div>
// // //       ))}
// // //       <button onClick={handleProduct}>Click</button>

// // //       <h1>Cart </h1>
// // //       {show.map((item)=>(
// // //         <li><img src={item.image} alt="" /></li>
// // //       ))}

// // //     </div>
// // //   )
// // // }

// // /////////////////////////////////////////////////////////////////////WEEK 2 REACT/////////////////////////////////////////////////////////////////////////////////////
// // //usecontext
// // // import React, { useReducer } from 'react'


// // // function reducer(state,action){
// // //   switch(action.type){
// // //     case 'num1':
// // //       return {...state,num1:action.payload}
// // //      case 'num2':
// // //       return {...state,num2:action.payload}
// // //       case 'ADD':
// // //         return{...state,result:Number(state.num1)+Number(state.num2)}
// // //       case 'SUB':
// // //         return {...state,result:Number(state.num1)-Number(state.num2)}
// // //       case 'MUL':
// // //         return {...state,result:Number(state.num1)*Number(state.num2)}
// // //       default:
// // //         return state
// // //   }
 

// // // }



// // // export default function App() {
// // //   const [state,dispatch]=useReducer(reducer,{num1:'',num2:'',result:''})

 
// // //   return (
// // //     <div>
// // //       <input type="text" placeholder='enter number 1' value={state.num1} onChange={(e)=>dispatch({type:'num1',payload:e.target.value})} />
// // //       <input type="text" placeholder='enter number 2' value={state.num2} onChange={(e)=>dispatch({type:'num2',payload:e.target.value})} />
// // //       <br />
      
// // //       <button  onClick={()=>dispatch({type:'ADD'})}>+</button><br />
// // //       <button onClick={()=>dispatch({type:'SUB'})}>-</button><br />
// // //       <button onClick={()=>dispatch({type:'MUL'})}>*</button>
// // //       <br />
     
// // //       <h2>Result:{state.result}</h2>
// // //     </div>
// // //   )
// // // }

// // //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // import React, { useState } from 'react'
// // // import { userContext } from './Hooks/UseContext/userContext'
// // // import ComponentA from './Hooks/UseContext/ComponentA'

// // // export default function App() {
// // //   const [username]=useState('ashika')
// // //   return (
// // //     <div>
// // //       <userContext.Provider value={{username}}>
// // //         <ComponentA/>
// // //       </userContext.Provider>
      
// // //     </div>
// // //   )
// // // }

// // //////////////////////////////////////////////////////////////////////////////////////////////
// // // import React, { useState } from 'react'
// // // import UseCapitalize from './UseCapitalize'

// // // export default function App() {
// // //   const [text,setText]=useState('')
// // //   const {toCapital}=UseCapitalize()
// // //   return (
// // //     <div>
// // //       <h1>To Capitalize a string</h1>
// // //       <input type="text" value={text} onChange={(e)=>setText(e.target.value)} />
// // //       <h1>{toCapital(text)}</h1>
// // //     </div>
// // //   )
// // // }



// // // import React, { useEffect, useState } from 'react'

// // // export default function App() {
    
// // //     const [size, setSize] = useState(window.innerWidth)

// // //     useEffect(() => {
// // //         const handleResize = () => {
// // //           console.log('window resized',window.innerWidth);
          
// // //             setSize(window.innerWidth)
// // //         }
// // //         window.addEventListener('resize', handleResize)

// // //         // return () => {
// // //         //     window.removeEventListener('resize', handleResize)
// // //         // }
// // //     }, [])

// // //     return (
// // //         <div>
// // //             <h2>{size}</h2>
// // //         </div>
// // //     )
// // // }
// // ///////////////////////////////////////////////////////////////////////////////////////
// // //lazy loading































// // // import React, { lazy, Suspense, useState } from 'react'
// // // const ComponentA=lazy(()=>import('./Hooks/UseContext/ComponentA'))
// // // const ComponentB=lazy(()=>import('./Hooks/UseContext/ComponentB'))

// // // export default function App() {
// // //   const [comp,setComp]=useState('C2')
// // //   function handleComp(){
// // //     setComp((P)=>P==='C1'?'C2':'C1')
// // //   }
// // //   return (
// // //     <div>
// // //       {
// // //         comp==='C1'&& (
        
// // //         <Suspense fallback={<h1 style={{color:'purple'}}>loading the ComponentA.....</h1>}>
// // //           <ComponentA />
// // //         </Suspense>
// // //       )
// // //       }
// // //       {
// // //         comp==='C2' && 
// // //         <Suspense fallback={<h1 style={{color:'red'}}>loading the ComponentB.....</h1>}>
// // //           <ComponentB />
// // //         </Suspense>
// // //       }

// // //       <button onClick={handleComp}>ok</button>
// // //     </div>
// // //   )
// // // }

// // ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // //USEMEMO
// // //...............................................................
// // // import React, { useState } from 'react'
// // // import ComponentA from './Hooks/UseContext/ComponentA'

// // // export default function App() {
// // //   const [num,setNum]=useState(0)
// // //   return (
// // //     <div>
// // //       <input type="text" val={num} onChange={(e)=>setNum(e.target.value)} />
// // //       <ComponentA value={num}/>
      
// // //     </div>
// // //   )
// // // }


// // //////////////////////////////////////////////////////////////////////////

// // //USE REDUCER:complex version of state to manage the state
// // // import React, { useReducer } from 'react'

// // // const reducer=(state,action)=>{
// // // switch(action.type){
// // //   case "+":
// // //     return state+1

// // //   case "-":
// // //     return state-1

// // //   case "0":
// // //     return 0
// // //   default:
// // //     return state
// // // }
// // // }

// // // const App = () => {
// // //   const [counter,dispatch]=useReducer(reducer,0)
// // //   return (
// // //     <div>
// // //       <h2>{counter}</h2>
// // //       <button onClick={()=>dispatch({type:'+'})}>+</button>
// // //       <button onClick={()=>dispatch({type:'0'})}>Reset</button>
// // //       <button onClick={()=>dispatch({type:'-'})}>-</button>
// // //     </div>
// // //   )
// // // }

// // // export default App



// // // import React, { useReducer } from 'react'
// // // import ComponentA from './Hooks/UseContext/ComponentA'
// // // import ComponentB from './Hooks/UseContext/ComponentB'
// // // function reducer(state,action){
// // //   switch(action.type){
// // //     case 'Home':
// // //       return 'HOME'
// // //     case 'ABOUT':
// // //       return 'ABOUT'
// // //     default:
// // //       return state
// // //   }
// // // }


// // // const App = () => {
// // //   const [page,dispatch]=useReducer(reducer,"Home")
// // //   return (
// // //     <div>
// // //       <button onClick={()=>dispatch({type:'Home'})}>Home</button>
// // //       <button onClick={()=>dispatch({type:'ABOUT'})}>about</button>

// // //       {
// // //         page==='HOME' && <h1>Home page</h1>
// // //       }
// // //       {
// // //         page==='ABOUT' && <h1>About page</h1>
// // //       }
      
// // //     </div>
// // //   )
// // // }

// // // export default App



// // //usecallback function

// // // import React, { useCallback, useState } from 'react'
// // // import ComponentA from './Hooks/UseContext/ComponentA'

// // // const App = () => {
// // //   const [count,setCount]=useState(0)
// // //   const [text,setText]=useState('')
// // //   const handleClick=useCallback(()=>{
// // //     console.log('button cliked'); 
// // //   },[])

  

// // //   return (
// // //     <div>
// // //       <h1>count:{count}</h1>
// // //       <button onClick={()=>setCount((c)=>c+1)}>+</button>
// // //       <input type="text"  onChange={(e)=>setText(e.target.value)} />
// // //       <ComponentA onHandleClick={handleClick}/>
      
// // //     </div>
// // //   )
// // // }

// // // export default App

// // ///////////////////////////////////////////////////////
// // // import React, { useState } from 'react'

// // // import UseCapitalize from './Hooks/CustomHook/UseCapitalize'

// // // export default function App() {
// // //     const {toCapitalize}=UseCapitalize()
// // //     const [text,setText]=useState('')
// // //   return (
// // //     <div>
// // //         <h1>capitalise the string</h1>
// // //         <input type="text" value={text} onChange={(e)=>setText(e.target.value)} />
// // //         <h1>{toCapitalize(text)}</h1>
      
// // //     </div>
// // //   )
// // // }

// // import React, { useMemo, useState } from 'react'

// // export default function UseMemo() {
// //     const [value,setValue]=useState(0);
// //     const [input,setInput]=useState(0);

// //     const square=useMemo(()=>{
// //         console.log('calculating the square...');
// //         return input * input
// //     },[input])

// //     const handleValue=()=>{
// //         setValue(prev=>prev+1)
// //     }

// //     const handleInputChange=(e)=>{
// //         setInput(e.target.value)
// //     }
// //   return (
// //     <div>
// //         <h1>Use memo square calculations</h1>
// //         <input type="text" value={input} onChange={handleInputChange} placeholder='enter a number' />
// //         <p>square of {input}:{square}</p>
// //         <button onClick={handleValue}>RerenderCounter:{value}</button>
      
// //     </div>
// //   )
// // }


// // import React from 'react'
// // import ComponentA from './Hooks/UseContext/ComponentA'
// // import ChangeTheme from './Hooks/UseContext/ChangeTheme'
// // import Calculator from './Hooks/UseContext/Calculator'
// // import ParentComp from './LazyLoading/ParentComp'
// // import Square from './Hooks/UseMemo/Square'

// // export default function App() {
// //   return (
// //     <div>
// //      {/* <ChangeTheme/> */}
// //      {/* <ParentComp/> */}
// //      <Square/>
// //     </div>
// //   )
// // }



// // import React, { useMemo, useState } from 'react'

// // export default function App() {
// //   const [count,setCount]=useState(0)
// //   const [number,setNumber]=useState(10)
// //   const isEven=useMemo(()=>{
// //     console.log('checking even or odd');
// //     return number%2===0
// //   },[number])
// //   return (
// //     <div>
// //       <button onClick={()=>setCount(c=>c+1)}>counter:{count}</button>
// //       <button onClick={()=>setNumber(n=>n+1)}>chnage Number</button>
// //       <h2>{number} is {isEven?'even':'odd'}</h2>
      
// //     </div>
// //   )
// // }



// // import React from 'react'

// // import UseReducer from './Hooks/UseReducer/UseReducer'

// // export default function App() {
// //   return (
// //     <div>
// //       <UseReducer/>
// //     </div>
// //   )
// // }
// /////////////////////////////////////////////////////////////////
// // import React from 'react'
// // import ChangeTheme from './Hooks/UseContext/ChangeTheme/ChangeTheme'
// // import ChildTheme from './Hooks/UseContext/ChangeTheme/ChildTheme'

// // export default function App() {
// //   return (
// //     <div>
// //       <ChangeTheme>
// //         <ChildTheme/>
// //       </ChangeTheme>
// //     </div>
// //   )
// // }
// //////////////////////////////////////////////////////////////////////////////////////////
// // import React from 'react'


// // import ThemeProvider from './ThemeContext/ThemeConetxt'
// // import Theme from './ThemeContext/Theme'


// // export default function App() {
// //   return (
// //     <div>
// //       <ThemeProvider>
// //         <Theme/>
// //       </ThemeProvider>
// //     </div>
// //   )
// // }

// /////////////////////////////////////////////////

// // import React from 'react'
// // import Theme from './ThemeContext/Theme'


// // export default function App() {
// //   return (
// //     <div>
// //     <Theme/> 
// //     </div>
// //   )
// // }

// ///////////////////////////////////////////////////////


// // import React from 'react'
// // import Parent from './Communication/ParentToChild/Parent'

// // export default function App() {
// //   return (
// //     <div>
// //       <Parent/>  
// //     </div>
// //   )
// // }


// ///////////////////////////////////////////////////////////////////////////

// // import React from 'react'
// // import Parent from './Communication/ChildToParent/Parent'

// // export default function App() {
// //   return (
// //     <div>
// //       <Parent/>
      
// //     </div>
// //   )
// // }

// ///////////////////////////////////////////////

// // import React from 'react'
// // import ToggleProvider from './Hooks/UseContext/Toggle/ToggleContext'
// // import Toggle from './Hooks/UseContext/Toggle/Toggle'

// // export default function App() {
// //   return (
// //     <div>
// //       <ToggleProvider>
// //         <Toggle/>
// //       </ToggleProvider>
// //     </div>
// //   )
// // }

// // import React from 'react'
// // import Parent from './FullDomainHook/StateFull/FormSubmission/Parent'

// // export default function App() {
// //   return (
// //     <div>
// //       <Parent/>
      
// //     </div>
// //   )
// // }
// ////////////////////////////////////////////////////////////////////////////////////////////////////
// // import React, { Suspense } from 'react'
// // const LazyState=React.lazy(()=>import('./Review/Statel'))

// // export default function App() {
// //   return (
// //     <div>
// //       <h1>this is parentComponent</h1>
// //     <Suspense fallback={<p>loading...</p>}>
// //     <LazyState/>
// //     </Suspense> 
// //     </div>
// //   )
// // }




// // import React, { Suspense, useState } from 'react'
// // import Statel from './Review/Statel'
// // import Child from './Review/Child'
// // const LazyOne=React.lazy(()=>import('./Review/Statel'))
// // const LazyTwo=React.lazy(()=>import('./Review/Child'))

// // export default function App() {
// //   const [comp,setComp]=useState('Statel')
// //   return (
// //     <div>
// //       {
// //         comp==='Statel' && 
// //         <Suspense fallback={<p>loading...........</p>}>
// //         <LazyOne/>
// //         </Suspense>
// //       }
// //       {
// //         comp==='Child' &&
// //         <Suspense fallback={<p>loading child............</p>}>
// //           <LazyTwo/>
// //         </Suspense>
// //       }

// //       <button onClick={()=>setComp((prev)=>prev=='Statel'?'Child':'Statel')}>ok</button>
      
// //     </div>
// //   )
// // }



// // import React from 'react'
// // import StopWatch from './Hooks/UseEffect/StopWatch'

// // export default function App() {
// //   return (
// //     <div>
// //       <StopWatch/> 
// //     </div>
// //   )
// // }


// // import React from 'react'

// // import ThemeProvider from './ThemeContext/ThemeConetxt'
// // import Theme from './ThemeContext/Theme'

// // export default function App() {
// //   return (
// //     <div>
// //       <ThemeProvider>
// //         <Theme/>
// //       </ThemeProvider>
// //     </div>
// //   )
// // }
// // import React from 'react'
// // import ThemeProvider from './ThemeContext/ThemeConetxt'
// // import Theme from './ThemeContext/Theme'

// // export default function App() {
// //   return (
// //     <div>
// //       <ThemeProvider>
// //         <Theme/>
// //       </ThemeProvider>
      
// //     </div>
// //   )
// // }


// // import React from 'react'
// // import Parent from './Examples/Parent'


// // export default function App() {
// //   return (
// //     <div>
// //       <Parent/>
    
// //     </div>
// //   )
// // }
// // import Dashboard from "./Examples/HOC/Dashnboard"
// // import WithAuth from "./Examples/HOC/WithAuth"
// // const ProtectedDashboard=WithAuth(Dashboard)
// // import React from 'react'

// // export default function App() {
// //   return (
// //     <div>
// //       <ProtectedDashboard/>
      
// //     </div>
// //   )
// // }

// ///////////////////////////////////////////////////////////////////////////////////
// // import React from 'react'
// // import ParentProvider from './SIB_COM/Parent'
// // import ChildA from './SIB_COM/ChildA'
// // import ChildB from './SIB_COM/ChildB'

// // export default function App() {
// //   return (
// //     <div>
// //       <ParentProvider>
// //         <ChildA/>
// //         <ChildB/>
// //       </ParentProvider>
      
// //     </div>
// //   )
// // }


// // import React from 'react'
// // import Parent from './Communication/ChildToParent/Parent'

// // export default function App() {
// //   return (
// //     <div>
// //       <Parent
// //       render={(pos)=><h1>{pos.x},{pos.y}</h1>}
// //       />

// //     </div>
// //   )
// // }



// // import React from 'react'
// // import ParentUseCallback from './Hooks/UseCallback/newFile/ParentUseCallback'

// // export default function App() {
// //   return (
// //     <div>
// //       <ParentUseCallback/>
      
// //     </div>
// //   )
// // }

// /////////////////////////////////////////
// //wrap component
// // import React from 'react'

// // const HelloWithBoarder=WithBorder(Hello)
// // const userCardWithBorder=WithBorder(UserCard)
// // const buttonWithBorder=WithBorder(Button)

// // export default function App() {
// //   return (
// //     <div>
// //       <HelloWithBoarder name='ashika'/>
// //       <userCardWithBorder user={{name:'john',age:25}}/>
// //       <buttonWithBorder text='click me'/>
      
// //     </div>
// //   )
// // }

// // import React from 'react'
// // import ThemeProvider  from "./ThemeContext/ThemeConetxt";
// // import Theme from "./ThemeContext/Theme";

// // export default function App() {
// //   return (
// //     <div>
// //      <ThemeProvider>
// //        <Theme/>
// //      </ThemeProvider>
// //     </div>
// //   )
// // }
// // import React from 'react'
// // import ParentProvider, { ParentContex } from './ReviewSIB/Parent'
// // import SibA from './ReviewSIB/SibA'
// // import Sibb from './ReviewSIB/Sibb'

// // export default function App() {
// //   return (
// //     <div>
// //      <ParentProvider>
// //       <SibA/>
// //       <Sibb/>
// //      </ParentProvider>
      
// //     </div>
// //   )
// // }

// // import React from 'react'
// // import Parent from './ChildToParentRed/Parent'
// // import Child from './ChildToParentRed/Child'

// // export default function App() {
// //   return (
// //     <div>
// //       <h1>Redux data flow</h1>
// //       <Parent/>
// //       <Child/>
      
// //     </div>
// //   )
// // }
// // import React from 'react'
// // import Provider from './Hooks/ReviewContext/Provider'
// // import Button from './Hooks/ReviewContext/Button'
// // import Checkbox from './Hooks/ReviewContext/Checkbox'

// // export default function App() {
// //   return (
// //     <Provider>
// //       <Button/>
// //       <Checkbox/>
// //     </Provider>
// //   )
// // }

// // import React from 'react'
// // import {BrowserRouter,Routes,Route} from 'react-router-dom'
// // import Home from '../../Home'
// // import About from '../../About'
// // import NotFound from '../../NotFound'

// // export default function App() {
// //   return (
// //     <BrowserRouter>
// //     <Routes>
// //       <Route path='/' element={<Home/>}/>
// //       <Route path='/about' element={<About/>}/>
// //       <Route path='*' element={<NotFound/>}/>
// //     </Routes>
// //     </BrowserRouter>
    
// //   )
// // }

// //////////////////////////////////



// import React from 'react'

// // import Debouncing from './Debouncing/Debouncing'
// // import ToggleControlled from './Toggle.jsx/ToggleControlled'



// // export default function App() {
// //   return (
// //     <div>
// //   <ToggleControlled/>
// //   {/* <NestedDrop/> */}
// //     </div>
// //   )
// // }



import React, { useRef, useState } from "react";

function TextForm(props) {
  const {setName}=props.sendData
  const inp = useRef(null)
  function name(e){
    e.preventDefault()
    setName(inp.current.value)
  }
	return (
		<>
			<form onSubmit={name}>
				<input ref={inp} placeholder="Enter your name" />
				<button type="submit">Submit</button>
			</form>
		</>
	);
}

function Greetings() {
  const [name,setName]=useState('')
	return (
		<>
			<h1>{name}</h1>
			<hr />
			<TextForm  sendData={{setName}}/>
		</>
	);
}

export default Greetings;






