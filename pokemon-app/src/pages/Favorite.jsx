import { useSelector } from "react-redux"
import PokemonCard from "../component/Card"

const Favorite = () => {
  // 1. 찜 목록 가져오기
  const favoriteList = useSelector((state) => state.favorite.list)

  return (
    <div className="p-5">
      <h2 className="text-2xl mb-4">⭐ 찜 목록</h2>

      {favoriteList.length === 0 ? (
        <p>찜한 포켓몬이 없습니다.</p>
      ) : (
        <div className="grid grid-cols-4 gap-4">
          {favoriteList.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorite