import { useEffect, useState } from "react";
import { getTrendingMovies, getMovieDetails } from "./services/tmdb";
import { likeMovie, addToFavorites, getRecommendations, getUserActions } from "./services/api";
import MovieCard from "./components/MovieCard";
import SearchBar from "./components/SearchBar";
import Section from "./components/Section";
import "./App.css";

export default function App() {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [likedMovies, setLikedMovies] = useState([]);
  const [favoriteMovies, setFavoriteMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("trending");

  const loadUserActions = async () => {
    try {
      const actions = await getUserActions();
      
      const likedActions = actions.filter(a => a.actionType === "LIKE");
      const favoriteActions = actions.filter(a => a.actionType === "FAVORITE");
      
      const likedIds = [...new Set(likedActions.map(a => a.movieId))];
      const favoriteIds = [...new Set(favoriteActions.map(a => a.movieId))];
      
      const likedMoviesData = await Promise.all(
        likedIds.map(id => getMovieDetails(id).catch(err => {
          console.error(`Erreur chargement film ${id}:`, err);
          return null;
        }))
      );
      
      const favoriteMoviesData = await Promise.all(
        favoriteIds.map(id => getMovieDetails(id).catch(err => {
          console.error(`Erreur chargement film ${id}:`, err);
          return null;
        }))
      );
      
      setLikedMovies(likedMoviesData.filter(movie => movie !== null));
      setFavoriteMovies(favoriteMoviesData.filter(movie => movie !== null));
      
    } catch (error) {
      console.error("Erreur lors du chargement des actions utilisateur:", error);
      setLikedMovies([]);
      setFavoriteMovies([]);
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [trendingData, recoData] = await Promise.all([
        getTrendingMovies(),
        getRecommendations().catch(() => [])
      ]);
      
      setTrendingMovies(trendingData.results || []);
      setRecommendations(recoData || []);
      
      await loadUserActions();
    } catch (error) {
      console.error("Erreur lors du chargement:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleLike = async (movieId) => {
    try {
      await likeMovie(movieId);
      await loadUserActions();
      
      const recoData = await getRecommendations().catch(() => []);
      setRecommendations(recoData || []);
    } catch (error) {
      console.error("Erreur lors du like:", error);
    }
  };

  const handleFavorite = async (movieId) => {
    try {
      await addToFavorites(movieId);
      await loadUserActions();
      
      const recoData = await getRecommendations().catch(() => []);
      setRecommendations(recoData || []);
    } catch (error) {
      console.error("Erreur lors de l'ajout aux favoris:", error);
    }
  };

  // Fonction de filtrage universelle
  const filterMovies = (movies) => {
    if (!searchQuery.trim()) return movies;
    return movies.filter(movie =>
      movie.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const tabs = [
    { id: "trending", label: "Films de la semaine", icon: "🔥" },
    { id: "recommendations", label: "Recommandations", icon: "🎯" },
    { id: "liked", label: "Films aimés", icon: "❤️" },
    { id: "favorites", label: "Mes favoris", icon: "⭐" }
  ];

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Header fixe */}
      <div className="app-header-wrapper">
        <div className="app-header-content">
          <header className="header">
            <h1>🎬 CinéHub</h1>
            <p>Découvrez et gérez vos films préférés</p>
          </header>

          <SearchBar value={searchQuery} onChange={setSearchQuery} />

          <div className="tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab ${activeTab === tab.id ? "active" : ""}`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenu scrollable */}
      <div className="app-content">
        {activeTab === "trending" && (
          <Section 
            title="Films de la semaine" 
            icon="🔥" 
            movies={filterMovies(trendingMovies)}
            onLike={handleLike}
            onFavorite={handleFavorite}
            showActions={true}
          />
        )}

        {activeTab === "recommendations" && (
          <Section 
            title="Recommandations" 
            icon="🎯" 
            movies={filterMovies(recommendations)}
            onLike={handleLike}
            onFavorite={handleFavorite}
            showActions={true}
          />
        )}

        {activeTab === "liked" && (
          <Section 
            title="Films aimés" 
            icon="❤️" 
            movies={filterMovies(likedMovies)}
            onLike={handleLike}
            onFavorite={handleFavorite}
            showActions={false}
          />
        )}

        {activeTab === "favorites" && (
          <Section 
            title="Mes favoris" 
            icon="⭐" 
            movies={filterMovies(favoriteMovies)}
            onLike={handleLike}
            onFavorite={handleFavorite}
            showActions={false}
          />
        )}
      </div>
    </div>
  );
}