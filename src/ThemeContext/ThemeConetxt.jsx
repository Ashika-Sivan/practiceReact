// import  { createContext } from 'react'
// import React, {  useState } from 'react'



// export const ThemeContex=createContext(null)
// export default function ThemeProvider({children}) {
//   const [theme,setTheme]=useState('light')
//   function handleTheme(){
//     setTheme((p)=>p=='light'?'dark':'light')
//   }
//   return (
//     <ThemeContex.Provider value={{theme,handleTheme}}>
//      {children}
//     </ThemeContex.Provider>
    
//   )
// }
// import React, { createContext, useState } from 'react'
// export const ThemeContex=createContext(null)


// export default function ThemeProvider({children}) {
//   const [theme,setTheme]=useState('dark')
//   return (
//     <div>
//       <ThemeContex.Provider value={{theme,setTheme}}>
//         {children}
//       </ThemeContex.Provider>

      
//     </div>
//   )
// }

