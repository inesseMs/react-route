import React from "react";
import MovieCard from "./MovieCard";
import movies from "./movies";

function MovieList() {
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <span style={styles.logo}>Current movies</span>
        <span style={styles.logoSub}>My List</span>
      </div>

      <div style={styles.content}>
        <h2 style={styles.subtitle}>My Favourite Shows</h2>
        {movies.map((movie, index) => (
          <MovieCard
            key={index}
            title={movie.title}
            description={movie.description}
            posterURL={movie.posterURL}
            rating={movie.rating}
            trailerURL={movie.trailerURL}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#121212",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    backgroundColor: "#f5c518",
    padding: "14px 32px",
    display: "flex",
    alignItems: "baseline",
    gap: "10px",
  },
  logo: {
    fontSize: "28px",
    fontWeight: "900",
    color: "#000",
    fontFamily: "Georgia, serif",
    fontStyle: "italic",
  },
  logoSub: {
    fontSize: "15px",
    fontWeight: "700",
    color: "#000",
  },
  content: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "32px 20px",
  },
  subtitle: {
    color: "#f5c518",
    fontStyle: "italic",
    fontFamily: "Georgia, serif",
    marginBottom: "24px",
  },
};

export default MovieList;
