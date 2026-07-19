import React from 'react';
import Modal from 'react-modal';

Modal.setAppElement(document.getElementById('root'));

function MovieModal({ movie, onClose, isModalOpen }) {
    if (!movie) return null;

    return (
        <Modal 
            isOpen={isModalOpen} onRequestClose={onClose} contentLabel={movie.Title}
            className="modal"
            overlayClassName="modal-overlay"
        >
            <div className="modal-content">
                <span onClick={onClose} className="close">&times;</span>
                <div className="modal-header">
                    <img src={movie.Poster} alt={movie.Title} />
                    <div className="modal-title">
                        <h2>{movie.Title}</h2>
                        <p><strong>Year:</strong> {movie.Year}</p>
                       
                        <p><strong>Director:</strong> {movie.Director}</p>
                        <p><strong>Plot:</strong> {movie.Plot}</p>
                    </div>
                </div>
                <div className="movie-body">
                     <p><strong>Genre:</strong> {movie.Genre}</p>
                     <p><strong>Rating:</strong> {movie.imdbRating}</p>
                     <p><strong>Runtime:</strong> {movie.Runtime}</p>
                     <p><strong>Cast:</strong> {movie.Actors}</p>
                     <p>{movie.Plot}</p>
                </div>
                    
                
            </div>
        </Modal>
    );
}

export default MovieModal;