import React, { useCallback } from 'react'

export default function UseCapitalize() {

    const toCapitalize=useCallback((str)=>{
        return str.toUpperCase()
    },[])
  return (
    {toCapitalize}
  )
}
