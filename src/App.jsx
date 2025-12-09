import { useState, useEffect } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MovieGrid from './components/MovieGrid'
import MovieModal from './components/MovieModal'
import StatsBar from './components/StatsBar'

// Categories and Genres configuration
export const CATEGORIES = [
  { id: 'all', label: 'All', icon: '🎬' },
  { id: 'kdrama', label: 'K-Drama', icon: '🇰🇷' },
  { id: 'kmovie', label: 'K-Movie', icon: '🎭' },
  { id: 'hollywood', label: 'Hollywood', icon: '🌟' },
  { id: 'anime', label: 'Anime', icon: '🍥' },
  { id: 'other', label: 'Other', icon: '🎥' },
]

export const GENRES = [
  'Action', 'Romance', 'Comedy', 'Thriller', 
  'Horror', 'Sci-Fi', 'Drama', 'Fantasy',
  'Mystery', 'Adventure', 'Historical'
]

// Local Storage key
const STORAGE_KEY = 'kdrama-tracker-movies'

function App() {
  // State
  const [movies, setMovies] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedGenres, setSelectedGenres] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingMovie, setEditingMovie] = useState(null)
  const [sortBy, setSortBy] = useState('dateAdded')

  // Load movies from localStorage on mount
  useEffect(() => {
    const savedMovies = localStorage.getItem(STORAGE_KEY)
    if (savedMovies) {
      setMovies(JSON.parse(savedMovies))
    }
  }, [])

  // Save movies to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies))
  }, [movies])

  // Add a new movie
  const addMovie = (movie) => {
    const newMovie = {
      ...movie,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString(),
    }
    setMovies([newMovie, ...movies])
    setIsModalOpen(false)
  }

  // Update an existing movie
  const updateMovie = (updatedMovie) => {
    setMovies(movies.map(m => 
      m.id === updatedMovie.id ? updatedMovie : m
    ))
    setIsModalOpen(false)
    setEditingMovie(null)
  }

  // Delete a movie
  const deleteMovie = (id) => {
    setMovies(movies.filter(m => m.id !== id))
  }

  // Open modal for editing
  const openEditModal = (movie) => {
    setEditingMovie(movie)
    setIsModalOpen(true)
  }

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false)
    setEditingMovie(null)
  }

  // Toggle genre filter
  const toggleGenre = (genre) => {
    setSelectedGenres(prev => 
      prev.includes(genre) 
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    )
  }

  // Filter and sort movies
  const filteredMovies = movies
    .filter(movie => {
      // Search filter
      if (searchQuery && !movie.title.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }
      // Category filter
      if (selectedCategory !== 'all' && movie.category !== selectedCategory) {
        return false
      }
      // Genre filter
      if (selectedGenres.length > 0 && !movie.genres.some(g => selectedGenres.includes(g))) {
        return false
      }
      return true
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title)
        case 'rating':
          return b.rating - a.rating
        case 'year':
          return b.year - a.year
        case 'dateAdded':
        default:
          return new Date(b.dateAdded) - new Date(a.dateAdded)
      }
    })

  // Count movies by category
  const getCategoryCount = (categoryId) => {
    if (categoryId === 'all') return movies.length
    return movies.filter(m => m.category === categoryId).length
  }

  return (
    <div className="app">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddClick={() => setIsModalOpen(true)}
      />
      
      <main className="main">
        <Sidebar 
          categories={CATEGORIES}
          genres={GENRES}
          selectedCategory={selectedCategory}
          selectedGenres={selectedGenres}
          onCategoryChange={setSelectedCategory}
          onGenreToggle={toggleGenre}
          getCategoryCount={getCategoryCount}
        />
        
        <section className="content">
          <StatsBar movies={movies} />
          
          <div className="content-header">
            <div>
              <h2 className="content-title">
                {CATEGORIES.find(c => c.id === selectedCategory)?.label || 'All'} Movies
              </h2>
              <span className="content-count">{filteredMovies.length} titles</span>
            </div>
            
            <select 
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="dateAdded">Recently Added</option>
              <option value="title">Title</option>
              <option value="rating">Rating</option>
              <option value="year">Year</option>
            </select>
          </div>
          
          <MovieGrid 
            movies={filteredMovies}
            onEdit={openEditModal}
            onDelete={deleteMovie}
          />
        </section>
      </main>
      
      {isModalOpen && (
        <MovieModal 
          movie={editingMovie}
          categories={CATEGORIES.filter(c => c.id !== 'all')}
          genres={GENRES}
          onSave={editingMovie ? updateMovie : addMovie}
          onClose={closeModal}
        />
      )}
    </div>
  )
}

export default App
