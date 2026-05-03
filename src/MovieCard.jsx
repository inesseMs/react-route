import React, { useState } from "react";
import { Link } from "react-router-dom";

function MovieCard({ title, description, posterURL, rating, trailerURL }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={`/movie/${encodeURIComponent(title)}`}
      state={{ title, description, posterURL, rating, trailerURL }}
      style={{ textDecoration: "none" }}
    >
      <div
        style={hovered ? { ...styles.card, ...styles.cardHover } : styles.card}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img src={posterURL} alt={title} style={styles.image} />
        <div style={styles.info}>
          <h3 style={styles.title}>{title}</h3>
          <p style={styles.description}>{description}</p>
          <p style={styles.rating}>
            {"★".repeat(rating)}{"☆".repeat(5 - rating)}
          </p>
        </div>
      </div>
    </Link>
  );
}

const styles = {
  card: {
    display: "flex",
    flexDirection: "row",
    backgroundColor: "#1f1f1f",
    border: "1px solid #333",
    marginBottom: "16px",
    overflow: "hidden",
    transition: "border-color 0.2s ease, background-color 0.2s ease",
    cursor: "pointer",
  },
  cardHover: {
    backgroundColor: "#2a2a2a",
    borderColor: "#f5c518",
  },
  image: {
    width: "140px",
    minWidth: "140px",
    height: "200px",
    objectFit: "cover",
    objectPosition: "top",
  },
  info: {
    padding: "20px 24px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "10px",
  },
  title: {
    color: "#f5c518",
    fontSize: "22px",
    margin: 0,
    fontStyle: "italic",
    fontFamily: "Georgia, serif",
  },
  description: {
    color: "#aaa",
    fontSize: "14px",
    fontStyle: "italic",
    fontFamily: "Georgia, serif",
    margin: 0,
    lineHeight: "1.6",
  },
  rating: {
    color: "#f5c518",
    fontSize: "18px",
    margin: 0,
  },
};

export default MovieCard;
