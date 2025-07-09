import { configureStore } from '@reduxjs/toolkit'
import testReducer from './slice/testSlice'

const store = configureStore({
  reducer: {
    test: testReducer
  },
})

export default store