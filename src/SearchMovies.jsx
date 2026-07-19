import React from 'react';

function SearchMovies({ addFavoriteMovie }) {
    const [movieTitle, setMovieTitle] = React.useState('');

    const handleSubmit = async (ev) => {
        ev.preventDefault();
        // Handle search logic here
        const url = `https://www.omdbapi.com/?apikey=48f33fe2&t=${(movieTitle)}`;

        try {
            const response = await fetch(url);
            const data = await response.json();
            addFavoriteMovie(data);
               
        } catch (error) {
            console.error('Error fetching movie data:', error);
        }
    };

    return (
        <div className="search-movies">
            
            <form onSubmit={handleSubmit}>
                <label htmlFor="search">Movie Title:</label>
                <input type="text" role="search" name="search" placeholder="Search for a movie..."
                    value={movieTitle} onChange={(ev) => setMovieTitle(ev.target.value)} />
                <button type="submit">Search Movies</button>
            </form>
            
        </div>
    );
}

export default SearchMovies;