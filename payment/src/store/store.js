import { configureStore } from '@reduxjs/toolkit'
import paymentReducer from './paymentSlice.js'

export const store = configureStore({
  reducer: { payment: paymentReducer },
  // Keeps card details in action data out of Redux DevTools
  devTools: false,
})