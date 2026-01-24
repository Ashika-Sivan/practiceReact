import React, { useState } from 'react'
import { userContext } from '../userContext'

export default function Dropdown({children}) {
    const [state,setState]=useState('select a topic')
    const [country,setCountry]=useState('')
      const [selectedCity, setSelectedCity] = useState('');


  return (
    <div>
        <userContext.Provider value={{state,setState,country,setCountry,selectedCity,setSelectedCity}}>
            {children}
        </userContext.Provider>
      
    </div>
  )
}
