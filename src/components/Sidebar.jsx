function Sidebar({ 
  categories, 
  genres, 
  selectedCategory, 
  selectedGenres, 
  onCategoryChange, 
  onGenreToggle,
  getCategoryCount 
}) {
  return (
    <aside className="sidebar">
      <div className="filter-section">
        <h3 className="filter-title">📂 Category</h3>
        <div className="filter-options">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-option ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => onCategoryChange(category.id)}
            >
              <span>{category.icon}</span>
              <span>{category.label}</span>
              <span className="count">{getCategoryCount(category.id)}</span>
            </button>
          ))}
        </div>
      </div>
      
      <div className="filter-section">
        <h3 className="filter-title">🎭 Genres</h3>
        <div className="genre-tags">
          {genres.map(genre => (
            <button
              key={genre}
              className={`genre-tag ${selectedGenres.includes(genre) ? 'active' : ''}`}
              onClick={() => onGenreToggle(genre)}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
