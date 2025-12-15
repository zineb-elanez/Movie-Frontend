import { poster } from "../utils/poster";

export default function MovieCard({ movie, onLike, onFavorite, showActions = true, badge = null }) {
  return (
    <div className="movie-card-list">
      <div className="movie-poster-list">
        <img src={poster(movie.poster_path)} alt={movie.title} />
        {badge && <span className="badge-list">{badge}</span>}
      </div>
      
      <div className="movie-details">
        <h3 className="movie-title-list">{movie.title}</h3>
        
        <p className="movie-description-list">
          {movie.overview || "Aucune description disponible."}
        </p>
        
        {showActions && (
          <div className="movie-actions-list">
            <button 
              onClick={() => onLike(movie.id)} 
              className="action-btn-list like-btn-list"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              J'aime
            </button>
            <button 
              onClick={() => onFavorite(movie.id)} 
              className="action-btn-list favorite-btn-list"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              Favoris
            </button>
          </div>
        )}
      </div>
    </div>
  );
}