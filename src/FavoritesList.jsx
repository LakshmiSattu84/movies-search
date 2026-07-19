import React from 'react';
import FavoriteMovie from './FavoriteMovie';

function FavoritesList({ favoriteMovies, removeFavoriteMovie, showModal }) {
  return (
    <div className="favourites-container">
        {favoriteMovies.length === 0 ? (
          <p>No favorite movies added yet!</p>
        ) : (
          <ul className="favourites-list">
            <h3>My Favorite Movies</h3>
            {favoriteMovies.map((movie, index) => (
              <FavoriteMovie key={index} movie={movie} removeFavoriteMovie={removeFavoriteMovie} showModal={showModal} />
            ))}
          </ul>
        )}
      </div>
  );
}


export default FavoritesList;

