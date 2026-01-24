// import React, { useState } from 'react'
// import { userContext } from './userContext'
// import ChildTheme from '../../Hooks/UseContext/ChildTheme'

// export default function ChangeTheme() {
//     const [theme,setTheme]=useState('dark')

//     function toggleTheme(){
//         setTheme(theme==='dark'?'light':'dark')
//     }
//   return (
//     <div>
//         <userContext.Provider value={{theme,toggleTheme}}>
//         <ChildTheme/>
//         </userContext.Provider>
      
//     </div>
//   )
// }

/////////////////////////////////////////////////////
import React, { useState } from 'react'
import { userContext } from '../userContext'

export default function ChangeTheme({children}) {
  const [language,setLanguage]=useState('')
  return (
    <div>
      <userContext.Provider value={{language,setLanguage}}>
        <children/>
      </userContext.Provider>

      
    </div>
  )
}

