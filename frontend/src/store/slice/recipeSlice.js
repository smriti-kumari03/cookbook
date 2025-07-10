import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../axios/api";

export const fetchPublicRecipes = createAsyncThunk(
  "recipes/fetchAll",
  async () => {
    const res = await api.get("/recipes/");
    return res.data;
  }
);

const recipeSlice = createSlice({
  name: "recipes",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPublicRecipes.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPublicRecipes.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.results;
      })
      .addCase(fetchPublicRecipes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default recipeSlice.reducer;
