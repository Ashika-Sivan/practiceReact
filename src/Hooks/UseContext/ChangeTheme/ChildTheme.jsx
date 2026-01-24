// import React from 'react'
// import { useContext } from 'react'
// import { userContext } from './userContext'
// export default function ChildTheme() {
//     const {theme,toggleTheme}=useContext(userContext)
//   return (
//     <div style={{background:theme==='dark'?'#000':'#fff',color:theme==='dark'?'#fff':'#000'}}>
//         <button onClick={toggleTheme}>Change</button>
      
//     </div>
//   )
// }

import React, { useContext } from 'react'
import { userContext } from '../userContext'

export default function ChildTheme() {
  const {language,setLanguage}=useContext(userContext)
  const option=['en','mal','hin']
  return (
    <div>
      <select value={language} onChange={(e)=>setLanguage(e.target.value)}>
        <option>

        </option>
      </select>
    </div>
  )
}
