import React, { useState } from 'react'

export default function NestedDrop() {
    const data={
        india: ["Kochi", "Delhi", "Mumbai"],
        USA:["New York", "Los Angeles", "Chicago"],
        UK:["London", "Manchester", "Liverpool"]
    }
    const [country,setCountry]=useState('')
    const [city,setCity]=useState('')

    const hanldeCountryChange=(e)=>{
        setCountry(e.target.value)
        setCity('')
    }
  return (
    <div>
        <select value={country} onChange={hanldeCountryChange}>
            <option value="">select country</option>
            {Object.keys(data).map((c)=>(
                <option key={c} value={c}>
                    {c}
                </option>
            ))}
        </select>


        <select value={city} onChange={(e)=>setCity(e.target.value)} disabled={!country}>
            <option value="">select city</option>
            {country && data[country].map((c)=>(
                <option key={c} value={c}>{c}</option>
            ))}
        </select>
    </div>
  )
}
