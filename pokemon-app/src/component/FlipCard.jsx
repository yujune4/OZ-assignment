import { useState } from "react"
import styled from "styled-components"

const Container = styled.div`
  perspective: 1000px;
`

const Inner = styled.div`
  position: relative;
  width: 300px;
  height: 300px;
  transform-style: preserve-3d;
  transition: transform 0.6s;
  transform: ${({ flipped }) =>
    flipped ? "rotateY(180deg)" : "rotateY(0deg)"};
`

const Face = styled.img`
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
`

const Back = styled(Face)`
  transform: rotateY(180deg);
`

const Button = styled.button`
  margin-top: 20px;
`

export default function FlipCard({ front, back }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <Container>
      <Inner flipped={flipped}>
        <Face src={front} alt="front" />
        <Back src={back} alt="back" />
      </Inner>
      <Button onClick={() => setFlipped(!flipped)}>
        뒤집기
      </Button>
    </Container>
  )
}