import { useSearchParams } from "react-router-dom"
import { useSelector } from "react-redux"
import { getRegExp } from "korean-regexp"
import PokemonCard from "../component/Card"

export default function Search() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get("query") || ""

  const pokemonList = useSelector((state) => state.pokemon.list)

  const regex = getRegExp(query)

  const filteredList = pokemonList.filter((pokemon) =>
    regex.test(pokemon.name)
  )

  return (
    <div className="p-5">
      <h2>검색 결과</h2>

      {filteredList.length === 0 ? (
        <p>검색 결과가 없습니다.</p>
      ) : (
        <div className="grid grid-cols-4 gap-4">
          {filteredList.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      )}
    </div>
  )
}