import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function MovieDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const { title, description, posterURL, rating, trailerURL } = location.state;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <span style={styles.logo}>CURRENT MOVIES</span>
        <span style={styles.logoSub}>My List</span>
      </div>

      <div style={styles.content}>
        <button onClick={() => navigate("/")} style={styles.backButton}>
          ← Back to Home
        </button>

        <div style={styles.topSection}>
          <img src={posterURL} alt={title} style={styles.poster} />
          <div style={styles.info}>
            <h1 style={styles.title}>{title}</h1>
            <p style={styles.rating}>
              {"★".repeat(rating)}{"☆".repeat(5 - rating)}{" "}
              <span style={styles.ratingNumber}>{rating} / 5</span>
            </p>
            <p style={styles.description}>{description}</p>
          </div>
        </div>

        <h2 style={styles.trailerTitle}>Trailer</h2>
        <div style={styles.iframeWrapper}>
          <iframe
            src={trailerURL}
            title={`${title} trailer`}
            style={styles.iframe}
            allowFullScreen
          />
        </div>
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
  backButton: {
    backgroundColor: "transparent",
    border: "1px solid #f5c518",
    color: "#f5c518",
    padding: "10px 20px",
    fontSize: "14px",
    cursor: "pointer",
    fontFamily: "Arial, sans-serif",
    marginBottom: "32px",
  },
  topSection: {
    display: "flex",
    flexDirection: "row",
    gap: "32px",
    marginBottom: "40px",
    alignItems: "flex-start",
  },
  poster: {
    width: "200px",
    minWidth: "200px",
    height: "290px",
    objectFit: "cover",
    objectPosition: "top",
  },
  info: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    paddingTop: "8px",
  },
  title: {
    color: "#f5c518",
    fontSize: "32px",
    margin: 0,
    fontStyle: "italic",
    fontFamily: "Georgia, serif",
  },
  rating: {
    color: "#f5c518",
    fontSize: "20px",
    margin: 0,
  },
  ratingNumber: {
    color: "#888",
    fontSize: "14px",
  },
  description: {
    color: "#ccc",
    fontSize: "15px",
    fontStyle: "italic",
    fontFamily: "Georgia, serif",
    lineHeight: "1.7",
    margin: 0,
  },
  trailerTitle: {
    color: "#f5c518",
    fontStyle: "italic",
    fontFamily: "Georgia, serif",
    fontSize: "22px",
    marginBottom: "16px",
  },
  iframeWrapper: {
    position: "relative",
    paddingBottom: "56.25%",
    height: 0,
    overflow: "hidden",
  },
  iframe: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    border: "none",
  },
};

export default MovieDetails;
