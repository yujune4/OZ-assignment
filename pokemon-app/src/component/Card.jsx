import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { memo } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addFavorite, removeFavorite } from "../RTK/favoriteSlice"

export const Card = memo(({ pokemon }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const favoriteList = useSelector((state) => state.favorite.list)
  const [isImageLoading, setIsImageLoading] = useState(true)  // ← 추가

  const isFavorite = favoriteList.some((item) => item.id === pokemon.id)

  const handleFavorite = (e) => {
    e.stopPropagation()
    if (isFavorite) {
      dispatch(removeFavorite(pokemon))
    } else {
      dispatch(addFavorite(pokemon))
    }
  }

  return (
    <section
      onClick={() => navigate(`/detail/${pokemon.id}`)}
      className="flex flex-col justify-center w-37.5 items-center cursor-pointer relative"
    >
      <button
        onClick={handleFavorite}
        className="absolute top-1 right-1 text-xl"
      >
        {isFavorite ? "⭐" : "☆"}
      </button>

      {isImageLoading && <p>로딩 중...</p>}  {/* ← 추가 */}
      <img
        className="w-30"
        src={pokemon.front}
        alt={pokemon.name}
        onLoad={() => setIsImageLoading(false)}  // ← 추가
        style={{ display: isImageLoading ? "none" : "block" }}  // ← 추가
      />
      <div className="pb-2 text-[#1e1e1e] flex items-center">
        {pokemon.name}
      </div>
    </section>
  )
})