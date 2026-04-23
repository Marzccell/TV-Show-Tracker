function MovieCard({ movie, onEdit, onDelete }) {
  const getCategoryClass = (category) => {
    const classes = {
      kdrama: 'kdrama',
      kmovie: 'kmovie',
      cdrama: 'cdrama',
      cmovie: 'cmovie',
      hollywood: 'hollywood',
      anime: 'anime',
      other: ''
    }
    return classes[category] || ''
  }

  const getCategoryLabel = (category) => {
    const labels = {
      kdrama: 'K-Drama',
      kmovie: 'K-Movie',
      cdrama: 'C-Drama',
      cmovie: 'C-Movie',
      hollywood: 'Hollywood',
      anime: 'Anime',
      other: 'Other'
    }
    return labels[category] || category
  }

  const handleDelete = (e) => {
    e.stopPropagation()
    if (window.confirm(`Delete "${movie.title}"?`)) {
      onDelete(movie.id)
    }
  }

  const handleEdit = (e) => {
    e.stopPropagation()
    onEdit(movie)
  }

  return (
    <article className="movie-card">
      <div className="movie-card-poster">
        {movie.posterUrl ? (
          <img src={movie.posterUrl} alt={movie.title} loading="lazy" />
        ) : (
          <div className="movie-card-poster-placeholder">🎬</div>
        )}
        
        <span className={`movie-card-category ${getCategoryClass(movie.category)}`}>
          {getCategoryLabel(movie.category)}
        </span>
        
        <div className="movie-card-rating">
          <span className="star">★</span>
          <span>{movie.rating}</span>
        </div>
        
        <div className="movie-card-actions">
          <button className="action-btn edit" onClick={handleEdit} title="Edit">
            ✏️
          </button>
          <button className="action-btn delete" onClick={handleDelete} title="Delete">
            🗑️
          </button>
        </div>
      </div>
      
      <div className="movie-card-info">
        <h3 className="movie-card-title" title={movie.title}>{movie.title}</h3>
        <div className="movie-card-meta">
          <span>{movie.year}</span>
          {movie.episodes && <span>• {movie.episodes} eps</span>}
        </div>
        
        {movie.genres && movie.genres.length > 0 && (
          <div className="movie-card-genres">
            {movie.genres.slice(0, 3).map(genre => (
              <span key={genre} className="movie-card-genre">{genre}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default MovieCard
