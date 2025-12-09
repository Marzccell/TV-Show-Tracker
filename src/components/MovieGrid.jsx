import MovieCard from './MovieCard'

function MovieGrid({ movies, onEdit, onDelete }) {
  if (movies.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🎬</div>
        <h3 className="empty-state-title">No movies found</h3>
        <p className="empty-state-text">
          Start tracking your favorite K-dramas and movies by clicking the "Add New" button above!
        </p>
      </div>
    )
  }

  return (
    <div className="movie-grid">
      {movies.map(movie => (
        <MovieCard 
          key={movie.id}
          movie={movie}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default MovieGrid
