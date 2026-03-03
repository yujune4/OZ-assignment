// component/Detail.jsx
import FlipCard from "./FlipCard"

const Detail = ({ pokemon }) => {
  if (!pokemon) return null;

  return (
    <FlipCard
      front={pokemon.sprites.front_default}
      back={pokemon.sprites.back_default}
    />
  )
}

export default Detail