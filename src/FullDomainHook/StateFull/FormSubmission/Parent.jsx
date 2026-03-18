import React, { useState } from 'react'
import Child from './Child'

export default function Parent() {
    const [userData,setUserData]=useState(null)

const handleDataChild=(data)=>{
    setUserData(data)  
}


  return (
    <div>
        <Child passToChild={handleDataChild}/>
        {userData && (
            <p>Name:{userData.name} and Email:{userData.email}</p>
        )}
      
    </div>
  )
}

//name,email
//callback from parent
//handle funcion-pass name and email defined in the child component
