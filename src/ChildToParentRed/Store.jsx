import { configureStore } from '@reduxjs/toolkit'
import UserReducer from '../ChildToParentRed/Slice'
export const store=configureStore({
   reducer:{
    user:UserReducer
   }
})