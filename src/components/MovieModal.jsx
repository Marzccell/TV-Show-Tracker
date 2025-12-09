import { useState, useEffect } from 'react'

function MovieModal({ movie, categories, genres, onSave, onClose }) {
  const [formData, setFormData] = useState({
    title: '',
    year: new Date().getFullYear(),
    category: 'kdrama',
    genres: [],
    rating: 5,
    posterUrl: '',
    episodes: '',
    notes: ''
  })

  useEffect(() => {
    if (movie) {
      setFormData({
        ...movie,
        genres: movie.genres || []
      })
    }
  }, [movie])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'year' || name === 'episodes' ? parseInt(value) || '' : value
    }))
  }

  const handleGenreToggle = (genre) => {
    setFormData(prev => ({
      ...prev,
      genres: prev.genres.includes(genre)
        ? prev.genres.filter(g => g !== genre)
        : [...prev.genres, genre]
    }))
  }

  const handleRatingChange = (rating) => {
    setFormData(prev => ({ ...prev, rating }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title.trim()) {
      alert('Please enter a title')
      return
    }
    onSave({
      ...formData,
      id: movie?.id
    })
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="modal-overlay active" onClick={handleOverlayClick}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">
            {movie ? 'Edit Entry' : 'Add New Entry'}
          </h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input
              type="text"
              name="title"
              className="form-input"
              placeholder="Enter movie/drama title"
              value={formData.title}
              onChange={handleChange}
              autoFocus
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Year</label>
              <input
                type="number"
                name="year"
                className="form-input"
                placeholder="2024"
                min="1900"
                max="2099"
                value={formData.year}
                onChange={handleChange}
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Episodes (for dramas)</label>
              <input
                type="number"
                name="episodes"
                className="form-input"
                placeholder="16"
                min="1"
                value={formData.episodes}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              name="category"
              className="form-select"
              value={formData.category}
              onChange={handleChange}
            >
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.icon} {cat.label}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Rating</label>
            <div className="star-rating-input">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  className={formData.rating >= star ? 'active' : ''}
                  onClick={() => handleRatingChange(star)}
                >
                  ★
                </button>
              ))}
            </div>
          </div>
          
          <div className="form-group">
            <label className="form-label">Genres</label>
            <div className="genre-checkboxes">
              {genres.map(genre => (
                <div key={genre} className="genre-checkbox">
                  <input
                    type="checkbox"
                    id={`genre-${genre}`}
                    checked={formData.genres.includes(genre)}
                    onChange={() => handleGenreToggle(genre)}
                  />
                  <label htmlFor={`genre-${genre}`}>{genre}</label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="form-group">
            <label className="form-label">Poster URL (optional)</label>
            <input
              type="url"
              name="posterUrl"
              className="form-input"
              placeholder="https://example.com/poster.jpg"
              value={formData.posterUrl}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Notes (optional)</label>
            <textarea
              name="notes"
              className="form-textarea"
              placeholder="Your thoughts about this movie/drama..."
              value={formData.notes}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {movie ? 'Update' : 'Add Entry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default MovieModal
