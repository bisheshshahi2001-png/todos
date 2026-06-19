import {configureStore} from '@reduxjs/toolkit'
import todoReducer from '../Feature/Todo.js'
export const Store = configureStore({
    reducer: todoReducer
})
