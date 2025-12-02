import { createSlice } from "@reduxjs/toolkit"

export const themeSlice = createSlice({
  name: "theme",
  initialState: {
    backgroundColor: "white",
    color: "black",
  },
  reducers: {
    toggleTheme: (state, action) => {
      state.backgroundColor = action.payload
    },
    toggleColor: (state, action) => {
      state.color = action.payload
    },
  },
})

export const { toggleTheme, toggleColor } = themeSlice.actions

export default themeSlice.reducer
