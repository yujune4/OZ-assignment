import { configureStore } from "@reduxjs/toolkit"
import { pokemonSlice } from "./slice"
import favoriteReducer from "./favoriteSlice";
import searchReducer from "./searchSlice";

export const store = configureStore({
  reducer: {
    pokemon: pokemonSlice.reducer,
    favorite: favoriteReducer,
    search: searchReducer
  }  
});

store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "favorites",
    JSON.stringify(state.favorite.list)
  );
});