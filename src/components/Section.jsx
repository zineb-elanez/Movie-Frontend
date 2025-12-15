import MovieCard from "./MovieCard";

export default function Section({ title, icon, movies, onLike, onFavorite, showActions }) {
  if (!movies || movies.length === 0) {
    return (
      <section className="section">
        <div className="section-header">
          <span>{icon}</span>
          <h2>{title}</h2>
        </div>
        <div className="empty-state">
          <p>Aucun film pour le moment</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="section-header">
        <span>{icon}</span>
        <h2>{title}</h2>
      </div>
      <div className="movie-row">
        {movies.map(movie => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onLike={onLike}
            onFavorite={onFavorite}
            showActions={showActions}
            badge={title === "Films de la semaine" ? "Tendance" : null}
          />
        ))}
      </div>
    </section>
  );
}