function FavoriteMovie({ movie, removeFavoriteMovie, showModal }) {
    const handleMovieClick = (movie) => {
        // Handle movie click logic here
        showModal(movie);
    };
  return (
    <li onClick={() => handleMovieClick(movie)} className="favourite-movie">
      <img src={movie.Poster} alt={movie.Title} />
      <div className="favourite-movie-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
       <button className="remove-button" onClick={() => removeFavoriteMovie(movie)}>Remove Movie</button>
    </li>
   
  );
}

export default FavoriteMovie;