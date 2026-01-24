import React from 'react'
import UseFetch from './UseFetch'

export default function DataFetch() {
  const data=UseFetch("https://fakestoreapi.com/products")
   
  return (
    <div>
        <h1>helloo</h1>
        {data.map((item)=>(
            <div key={item.id}>
                <h3>{item.titke}</h3>
                <img src={item.image} alt="" width='180' />
                <h4>{item.price}</h4>
            </div>
        ))}
      
    </div>
  )
}
