import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../axios/api";

export const fetchPublicCookbooks = createAsyncThunk(
  "cookbooks/fetchPublic",
  async () => {
    const response = await api.get("/cookbooks/");
    return response.data;
  }
);

const cookbookSlice = createSlice({
  name: "cookbooks",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPublicCookbooks.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPublicCookbooks.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.results;
      })
      .addCase(fetchPublicCookbooks.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default cookbookSlice.reducer;
