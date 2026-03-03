import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  list: JSON.parse(localStorage.getItem("favorites")) || []
}

const favoriteSlice = createSlice({
  name: "favorite",
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const exists = state.list.find(
        (pokemon) => pokemon.id === action.payload.id
      )

      if (exists) {
        state.list = state.list.filter(
          (pokemon) => pokemon.id !== action.payload.id
        )
      } else {
        state.list.push(action.payload)
      }
    }
  }
})

export const { toggleFavorite } = favoriteSlice.actions
export default favoriteSlice.reducer