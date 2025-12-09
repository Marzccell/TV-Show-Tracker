function Header({ searchQuery, onSearchChange, onAddClick }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <div className="logo-icon">🎬</div>
          <span className="logo-text">Drama Tracker</span>
        </div>
        
        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input 
            type="text"
            className="search-input"
            placeholder="Search movies & dramas..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        
        <button className="add-button" onClick={onAddClick}>
          <span>+</span>
          <span>Add New</span>
        </button>
      </div>
    </header>
  )
}

export default Header
