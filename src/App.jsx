import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MovieList from "./MovieList";
import MovieDetails from "./MovieDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:title" element={<MovieDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
