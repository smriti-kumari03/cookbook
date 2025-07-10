import { configureStore } from "@reduxjs/toolkit";
import testReducer from "./slice/testSlice";
import authReducer from "./slice/authSlice";
import userReducer from "./slice/userSlice";
import recipeReducer from "./slice/recipeSlice";
import coobookReducer from "./slice/cookbookSlice";

const store = configureStore({
  reducer: {
    test: testReducer,
    auth: authReducer,
    users: userReducer,
    recipes: recipeReducer,
    cookbooks: coobookReducer,
  },
});

export default store;
