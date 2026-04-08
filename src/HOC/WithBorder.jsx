import React from 'react'

export default function WithBorder(WrappedComponent) {
    return function enhancedComponent(props){
        return (
            <div style={{border:'2px solid red',padding:'1px'}}>
            <WrappedComponent {...props}/>
            </div>
        )
    }
}
