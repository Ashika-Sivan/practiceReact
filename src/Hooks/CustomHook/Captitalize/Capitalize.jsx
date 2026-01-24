import React, { useState } from 'react'
import UseCapitalize from './UseCapitalize'

export default function Capitalize() {

    const [text,setText]=useState('')
    const {toCapitalize}=UseCapitalize()
  return (
    <div>
        <h1>capilise strinhg</h1>
        <p>{toCapitalize(text)}</p>
        <input type="text" value={text} onChange={(e)=>setText(e.target.value)}/>
      
    </div>
  )
}
