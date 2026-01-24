import React, { useContext } from 'react'
import { userContext } from '../userContext'


export default function ChildDropdown() {
    const {state,setState,country,setCountry,selectedCity,setSelectedCity}=useContext(userContext)

    const options=['Node','Js','mongodb','DSA']
      const data = {
    'USA': ['New York', 'Los Angeles', 'Chicago'],
    'India': ['Mumbai', 'Delhi', 'Bangalore'],
    'UK': ['London', 'Manchester', 'Birmingham']
  }

  return (
    <div>
         <h1>{state}</h1>
        <div className='dropdown country-dropdown'>
            <label>country</label>

            <select value={country} onChange={(e)=>{
                setCountry(e.target.value)
                setSelectedCity('')
            }}>
                <option value="">Select Country</option>
                {Object.keys(data).map((c)=>(
                    <option key={c} value={c}>
                            {c}
                    </option>
                ))}
            </select>
        </div>

        {country && (
            <div className='dropdown city-dropdown'>
                <label>City</label>
                <select value={selectedCity} onChange={(e)=>setSelectedCity(e.target.value)}>
                    <option value="">Select City</option>
                    {country && data[country].map((c)=>(
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            </div>
        )}

        {selectedCity &&(
            <div className='result'>You selected <b>{country}</b> <b>{selectedCity}</b></div>
        )}

        <select  onChange={(e)=>setState(e.target.value)}>
             <option disabled>Select a topic</option>
            {options.map((item,index)=>(
                <option key={index} value={item}>
                    {item}
                </option>
            ))}
        </select>
      
    </div>
  )
}
