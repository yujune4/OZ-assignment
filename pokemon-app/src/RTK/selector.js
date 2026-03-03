import { createSelector } from "@reduxjs/toolkit"

//
// 1️⃣ 상세 페이지용
//
export const selectPokemonById = (pokemonId) =>
  createSelector(
    (state) => state.pokemon.data,
    (pokemon) => pokemon.find((el) => el.id === pokemonId),
  )

//
// 2️⃣ 검색 필터용 (추가)
//
const selectPokemonList = (state) => state.pokemon.data
const selectSearchTerm = (state) => state.search.keyword

export const selectFilteredPokemon = createSelector(
  [selectPokemonList, selectSearchTerm],
  (pokemonList, searchTerm) => {
    return pokemonList.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }
)