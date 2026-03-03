import React, { Suspense } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"

const Main = React.lazy(() => import("./pages/Main"))
const Detail = React.lazy(() => import("./pages/Detail"))
const Search = React.lazy(() => import("./pages/Search"))
const Favorite = React.lazy(() => import("./pages/Favorite"))

export default function App() {
  return (
    <BrowserRouter>
      <h1
        style={{
          borderTop: "5px solid red",
          backgroundColor: "black",
          color: "white",
          padding: "20px",
        }}
      >
        포켓몬 도감
      </h1>
      <Routes>
        <Route
          path="/"
          element={
            <Suspense fallback={<div>로딩 중...</div>}>
              <Main />
            </Suspense>
          }
        />
        <Route
          path="/detail/:pokemonId"
          element={
            <Suspense fallback={<div>로딩 중...</div>}>
              <Detail />
            </Suspense>
          }
        />
        <Route
          path="/search"
          element={
            <Suspense fallback={<div>로딩 중...</div>}>
              <Search />
            </Suspense>
          }
        />
        <Route
          path="/favorite"
          element={
            <Suspense fallback={<div>로딩 중...</div>}>
              <Favorite />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}