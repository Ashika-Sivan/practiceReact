import React from 'react'
import WithMessage from './WithMessage'

const ProductList = ({products}) => {
  return (
    <div>
      <h1>Product List</h1>
      {products.map((p)=>(
        <p key={p.id}>{p.name}</p>
      ))}
      
    </div>
  )
}

export default WithMessage(ProductList)
