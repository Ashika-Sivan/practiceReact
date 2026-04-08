import React from 'react'

const WithMessage = (WrappedComponent) => {
  return function loaderComponent({isLoading,...props}){
    if(isLoading){
      return <h1>loading...</h1>
    }
    return <WrappedComponent {...props}/>
  }
}

export default WithMessage
