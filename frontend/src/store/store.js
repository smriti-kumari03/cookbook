import { configureStore } from '@reduxjs/toolkit'
import testReducer from './slice/testSlice'
import authSlice from './slice/authSlice'
import userSlice from './slice/userSlice'

const store = configureStore({
  reducer: {
    test: testReducer,
    auth: authSlice,
    user: userSlice
  },
})

export default store