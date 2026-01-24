import React, { useMemo, useState } from 'react'

export default function Square() {
    const [num,setNum]=useState(0)
    const [theme,setTheme]=useState('dark')

    const calSquare=useMemo(()=>{
        console.log('calculating...')
        return num*num
    },[num])


  return (
    <div>
        <h1>square calcukation:{calSquare}</h1>
        <button onClick={()=>setNum((n)=>n+1)}>inc</button>
        

      
    </div>
  )
}


import React, { useState } from 'react'

export default function Square() {
  const [search,setSerch]=useState('')
  const filtereedProduct=useMemo(()=>{
    return Product.filter((x)=>x.name.toLowerCase().includes(search.toLowerCase()))
  },[search,Product])

  return (
    <div>
      <input type="text"  value={search} onChange={(e)=>setSerch(e.target.value)} />
      <ul>
        {filtereedProduct.map((p)=>{
          <li key={p.id}>{p.name}</li>
        })}
      </ul>
    </div>
  )
}
////////////////////////////////////////////////////////////////////////////