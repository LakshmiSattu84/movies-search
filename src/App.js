import React from 'react';
import logo from './logo.svg';
import './App.css';
import SearchMovies from './SearchMovies';
import FavoritesList from './FavoritesList';
import MovieModal from './MovieModal';
import './styles.css';

function App() {
  const [favoriteMovies, setFavoriteMovies] = React.useState([]);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedMovie, setSelectedMovie] = React.useState(null);

  const addFavoriteMovie = (movie) => {
    setFavoriteMovies((prevFavorites) => [...prevFavorites, movie]);
  };

  const removeFavoriteMovie = (movie) => {
    setFavoriteMovies((prevFavorites) =>
      prevFavorites.filter((favMovie) => favMovie.imdbID !== movie.imdbID)
    );
  };

  const showModal = (movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  console.log(favoriteMovies);
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        
      </header>
      <main>
        <SearchMovies addFavoriteMovie={addFavoriteMovie} />
        <FavoritesList 
          favoriteMovies={favoriteMovies} 
          removeFavoriteMovie={removeFavoriteMovie}
          showModal={showModal}
        />
        {selectedMovie && (
          <MovieModal 
            movie={selectedMovie}
            onClose={closeModal}
            isModalOpen={isModalOpen}
          />
        )}
      </main>
    </div>
  );
}

export default App;
