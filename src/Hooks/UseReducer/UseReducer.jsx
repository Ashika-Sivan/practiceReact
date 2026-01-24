// // import React, { useReducer, useState } from 'react'

import { useCallback } from "react";

// // const reducer=(state,action)=>{
// //     switch(action.type){
// //         case '+':
// //             return state+1
// //         case '-':
// //             return state-1
// //         case 'Reset':
// //             return 0
// //         default:
// //             return state
// //     }
// // }


// // export default function UseReducer() {
// //     const [count,dispatch]=useReducer(reducer,0)
// //   return (
// //     <div>
// //         <h1>{count}</h1>
// //         <button onClick={()=>dispatch({type:'+'})}>+</button>
// //         <button onClick={()=>dispatch({type:'-'})}>-</button>
// //         <button onClick={()=>dispatch({type:'Reset'})}>Reset</button>
      
// //     </div>
// //   )
// // }
// ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// // import React, { useReducer } from 'react'

// // function reducer(state,action){
// //     switch(action.type){
// //         case "ADD_ITEM":
// //             return [...state,action.payload];
// //         case "REMOVE_ITEM":
// //             return state.filter(item=>item.id!==action.payload)
// //         default:
// //             return state
// //     }
// // }

// // export default function UseReducer() {
// //     const [cart,dispatch]=useReducer(reducer,[])
// //   return (
// //     <div>
// //       <h1>shoping cart</h1>

// //       <button onClick={()=>dispatch({type:"ADD_ITEM",payload:{id:1,name:'shoe'}})}>Add show</button>
// //       <ul>
// //         {cart.map((item)=>{
// //             return <li key={item.id}>{item.name} <button onClick={()=>dispatch({type:'REMOVE_ITEM',payload:item.id})}> ❌</button></li>
// //         })}
// //       </ul>
// //     </div>
// //   )
// // }
// ///////////////////////////////////////////////////////////////////////////////////////////

// // import React, { useReducer } from 'react'


// // function reducer(state,action){
// //     switch(action.type){
// //         case "ADD":
// //             return {count:state.count+1}
// //         case "SUB":
// //             return {count:state.count-1}
// //         case 'RESET':
// //             return {count:0}
// //         default:
// //             return state
// //     }
// // }

// // export default function UseReducer() {

// //     const [val,dispatch]=useReducer(reducer,{count:0})
// //   return (
// //     <div>
// //         <h1>count{val.count}</h1>
// //         <button onClick={()=>dispatch({type:'ADD'})}>+</button>
// //         <button onClick={()=>dispatch({type:'SUB'})}>-</button>
// //         <button onClick={()=>dispatch({type:'RESET'})}>RESET</button>
      
// //     </div>
// //   )
// // }
// /////////////////////////////////////////////////////////////////////////////////////////////
// // import React, { useReducer } from 'react'

// // function countReducer(state,action){
// //     switch (action.type){
// //         case 'INCR':
// //             return state+1;
// //         case 'DECR':
// //             return state-1;
// //         case 'RESET':
// //             return 0
// //         default:
// //             return state
// //     }
// // }

// // export default function UseReducer() {
// //     const [count,dispatch]=useReducer(countReducer,0)
// //   return (
// //     <div>
// //         <h1>Count:{count}</h1>
// //         <button onClick={()=>dispatch({type:'INCR'})}>+</button>
// //         <button onClick={()=>dispatch({type:'DECR'})}>-</button>
// //         <button onClick={()=>dispatch({type:'RESET'})}>RESET</button> 
// //     </div>
// //   )
// // }
// /////////////////////////////////////////////////////////////////////////////////////////////////////////

// //TIMER///////////////////

// // import React, { useEffect, useReducer } from 'react'
// // const initialState={
// //     time:0,
// //     isRunning:false
// // }


// // function reducer(state,action){
// //     switch(action.type){
// //         case 'TICK':
// //             return {...state,time:state.time+1}
// //         case 'START':
// //             return {...state,isRunning:true}
// //         case 'STOP':
// //             return {...state,isRunning:false}
// //         case 'RESET':
// //             return {time:0,isRunning:false}
// //         default:
// //             return state
// //     }
// // }

// // export default function UseReducer() {

// //     const [state,dispatch]=useReducer(reducer,initialState)

// //     useEffect(()=>{
// //         let timer;
// //         if(state.isRunning){
// //             timer=setInterval(()=>{
// //                 dispatch({type:'TICK'})
// //             },1000)
// //         }
// //         return ()=>clearInterval(timer)
// //     },[state.isRunning])


// //   return (
// //     <div>
// //       <h1>Timer:{state.time}</h1>
// //       <button onClick={()=>dispatch({type:'START'})}>START</button>
// //       <button onClick={()=>dispatch({type:'STOP'})}>STOP</button>
// //       <button onClick={()=>dispatch({type:'RESET'})}>RESET</button>
// //     </div>
// //   )
// // }
// /////////////////////////////////////////////////////////

// // import React, { useReducer } from 'react'

// // function reducer(state){
// //     return !state
// // }

// // export default function UseReducer() {

// //     const [isOn,dispatch]=useReducer(reducer,false)
// //   return (
// //     <div>
// //         <h1>{isOn?'ON':'OFF'}</h1>
// //         <button onClick={dispatch}>Toggle</button>
      
// //     </div>
// //   )
// // }
// ///////////////////////////////////////////////////////////////////////


// // import React, { useReducer } from 'react'
// // const initialState={
// //     result:0
// // }

// // function reducer(state,action){
// //     switch(action.type){
// //         case 'ADD':
// //             return {result:action.a+action.b}
// //         case 'SUB':
// //             return {result:action.a-action.b}
// //         case 'MUL':
// //             return {result:action.a*action.b}
// //         case 'DIV':
// //             return {result:action.b!==0?action.a/action.b:'cannot divide by zero'}
// //         case 'CLEAR':
// //             return {result:0}
// //         default:
// //             state
// //     }
// // }

// // export default function UseReducer() {
// //     const [state,dispatch]=useReducer(reducer,initialState)
// //   return (
// //     <div>
// //       <h1>Result:{state.result}</h1>
// //       <button onClick={()=>dispatch({type:'ADD',a:10,b:5})}>ADD</button>
// //       <button onClick={()=>dispatch({type:'SUB',a:10,b:5})}>SUB</button>
// //       <button onClick={()=>dispatch({type:'MUL',a:10,b:5})}>MUL</button>
// //       <button onClick={()=>dispatch({type:'DIV',a:10,b:5})}>DIV</button>
// //       <button onClick={()=>dispatch({type:'CLEAR'})}>CLEAR</button>
// //     </div>
// //   )
// // }
// /////////////////////////////////////////////////////////////


// // import React, { useReducer, useState } from 'react'

// // const initialState={
// //     result:0
// // }

// // function reducer(state,action){
// //     switch(action.type){
// //         case 'CALCULATE':
// //             const {num1,num2,operator}=action.payload
// //         switch(operator){
// //             case 'ADD':
// //             return {result:num1+num2}
// //             case 'SUB':
// //             return {result:num1-num2}
// //             case 'MUL':
// //             return {result:num1*num2}
// //             case 'DIV':
// //             return {result:num2!==0?num1/num2:'cant divide'}
// //             default:
// //             return state  
// //         }
// //         case 'CLEAR':
// //             return {result:0}
// //         default:
// //             return state
        
// //     }

// // }

// // export default function UseReducer() {
// //     const [num1,setNum1]=useState(0)
// //     const [num2,setNum2]=useState(0)
// //     const [state,dispatch]=useReducer(reducer,initialState)
// //   return (
// //     <div>
// //         <input type="number" value={num1} onChange={(e)=>setNum1(e.target.value)}  />
// //         <input type="text" value={num2} onChange={(e)=>setNum2(e.target.value)} />
// //         <button onClick={()=>dispatch({type:'CALCULATE',payload:{num1,num2,operator:'ADD'}})}>+</button>
// //         <button onClick={()=>dispatch({type:'CALCULATE',payload:{num1,num2,operator:'SUB'}})}>-</button>
// //         <button onClick={()=>dispatch({type:'CALCULATE',payload:{num1,num2,operator:'MUL'}})}>*</button>
// //         <button onClick={()=>dispatch({type:'CALCULATE',payload:{num1,num2,operator:'DIV'}})}>/</button>
      
// //     </div>
// //   )
// // }










// //////////////////////////////////////////////////////////////////////////
// // import React, { act, useReducer } from 'react'

// // function reducer(state,action){
// //     switch(action.type){
// //         case 'NUM1':
// //             return {...state,num1:action.payload}
// //         case 'NUM2':
// //             return {...state,num2:action.payload}
// //         case 'ADD':
// //             return {...state,result:state.num1+state.num2}
// //         case 'SUB':
// //             return {...state,result:state.num1-state.num2}
// //         case 'MUL':
// //             return {...state,result:state.num1*state.num2}
// //         case 'DIV':
// //             return {...state,result:state.num2!==0?state.num1/state.num2:'error'}
// //         case 'RESET':
// //             return {num1:0,num2:0,result:0}
// //         default:
// //             return state
// //     }
// // }

// // export default function UseReducer() {

// //     const [state,dispatch]=useReducer(reducer,{num1:0,num2:0,result:0})
// //   return (
// //     <div>

// //         <h1>Simple Calculator</h1>
// //         <h2>{state.result}</h2>
// //         <input type="text" value={state.num1} onChange={(e)=>dispatch({type:'NUM1',payload:Number(e.target.value)})} />
// //         <input type="text" value={state.num2} onChange={(e)=>dispatch({type:'NUM2',payload:Number(e.target.value)})} />

// //         <button onClick={()=>dispatch({type:'ADD'})}>+</button>
// //         <button onClick={()=>dispatch({type:'SUB'})}>-</button>
// //         <button onClick={()=>dispatch({type:'MUL'})}>*</button>
// //         <button onClick={()=>dispatch({type:'DIV'})}>/</button>
// //         <button onClick={()=>dispatch({type:'RESET'})}>RESET</button>
        
      
// //     </div>
// //   )
// // }

// //////////////////////////////////////////////////////////////////////////////////

// // import React, { useReducer } from 'react'

// // function reducer(state,action){
// //     switch(action.type){
// //         case 'NUM1':
// //             return {...state,num1:action.payload}
// //         case 'NUM2':
// //             return {...state,num2:action.payload}
// //         case 'ADD':
// //             return {...state,result:state.num1+state.num2}
// //         case 'SUB':
// //             return {...state,result:state.num1-state.num2}
// //         case 'MUL':
// //             return {...state,result:state.num1*state.num2}
// //         case 'DIV':
// //             return {...state,result:state.num2!==0?state.num1/state.num2:'error'}
// //         case 'RESET':
// //             return {num1:0,num2:0,result:0}
// //         default:
// //             return state
// //     }
// // }

// // export default function UseReducer() {
// //     const [state,dispatch]=useReducer(reducer,{num1:0,num2:0,result:0})
// //   return (
// //     <div>
// //         <h1>MY CALCULATOR</h1>

// //             <h3>{state.result}</h3>
// //            <input type="text" value={state.num1} onChange={(e)=>dispatch({type:'NUM1',payload:Number(e.target.value)})} />
// //            <input type="text" value={state.num2}onChange={(e)=>dispatch({type:'NUM2',payload:Number(e.target.value)})} />

// //             <button onClick={()=>dispatch({type:'ADD'})}>ADD</button>
// //             <button onClick={()=>dispatch({type:'SUB'})}>SUB</button>
// //             <button onClick={()=>dispatch({type:'DIV'})}>DIV</button>
// //             <button onClick={()=>dispatch({type:'MUL'})}>MUL</button>
// //             <button onClick={()=>dispatch({type:'RESET'})}>RESET</button>
// //     </div>
// //   )
// // }

// /////////////////////////////////////////////////

// import React, { useReducer, useState } from 'react'


// function reducer(state,action){
//     const initialState={
//         todos:[]
//     }
//     switch(action.type){
//         case 'ADD_ITEM':
//             return {todos:[...state.todos,action.payload]}
//         case 'EDIT_ITEM':
//             return  {todos:state.todos.map((todod)=>todod.id===action.payload.id?{...todod,text:action.payload.text}:todod)}
//             case 'DELETE_TODO':
//                 return {todos:state.todos.filter((item)=>item.id!==action.payload.id)}
//     }
// }

// export default function UseReducer() {
//     const [item,dispatch]=useReducer(reducer,initialState)
//     const [input,setInput]=useState('')
//     const [edit,setEdit]=useState('')

//     function addItem(item){
//         dispatch({type:'ADD_ITEM',payload:input})
//         setInput('')
//     }

//     function handleEdit(){
//         dispatch({type:'EDIT_ITEM',payload:{id:edit,text:input}})
//     }
//   return (
//     <div>
//         <input type="text" name="" id="" onChange={(e)=>setInput(e.target.value)} />

      
//     </div>
//   )
// }




