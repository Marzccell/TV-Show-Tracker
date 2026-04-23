import { useState, useEffect } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MovieGrid from './components/MovieGrid'
import MovieModal from './components/MovieModal'
import StatsBar from './components/StatsBar'
import { supabase } from './lib/supabase'

// Categories and Genres configuration
export const CATEGORIES = [
  { id: 'all', label: 'All', icon: '🎬' },
  { id: 'kdrama', label: 'K-Drama', icon: '🇰🇷' },
  { id: 'kmovie', label: 'K-Movie', icon: '🎭' },
  { id: 'cdrama', label: 'C-Drama', icon: '🇨🇳' },
  { id: 'cmovie', label: 'C-Movie', icon: '🏮' },
  { id: 'hollywood', label: 'Hollywood', icon: '🌟' },
  { id: 'anime', label: 'Anime', icon: '🍥' },
  { id: 'other', label: 'Other', icon: '🎥' },
]

export const GENRES = [
  'Action', 'Romance', 'Comedy', 'Thriller', 
  'Horror', 'Sci-Fi', 'Drama', 'Fantasy',
  'Mystery', 'Adventure', 'Historical'
]

// Supabase table name
const TABLE = 'shows'

function App() {
  // State
  const [movies, setMovies] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedGenres, setSelectedGenres] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingMovie, setEditingMovie] = useState(null)
  const [sortBy, setSortBy] = useState('dateAdded')

  // Load movies from Supabase on mount
  useEffect(() => {
    const loadMovies = async () => {
      const { data, error } = await supabase.from(TABLE).select('*')
      if (error) {
        console.error('Failed to load shows:', error)
        return
      }
      setMovies(data.map(show => ({
        ...show,
        genres: typeof show.genres === 'string' ? JSON.parse(show.genres) : (show.genres || [])
      })))
    }
    loadMovies()
  }, [])

  // Add a new movie
  const addMovie = async (movie) => {
    const { id, ...movieData } = movie
    const row = {
      title: movieData.title,
      year: movieData.year || null,
      category: movieData.category,
      genres: JSON.stringify(movieData.genres || []),
      rating: movieData.rating,
      posterUrl: movieData.posterUrl || '',
      episodes: movieData.episodes || null,
      notes: movieData.notes || '',
      dateAdded: new Date().toISOString(),
    }
    const { data, error } = await supabase.from(TABLE).insert(row).select().single()
    if (error) {
      console.error('Failed to add show:', error)
      alert('Failed to add show: ' + error.message)
      return
    }
    const newMovie = { ...data, genres: movieData.genres || [] }
    setMovies([newMovie, ...movies])
    setIsModalOpen(false)
  }

  // Update an existing movie
  const updateMovie = async (updatedMovie) => {
    const row = {
      title: updatedMovie.title,
      year: updatedMovie.year || null,
      category: updatedMovie.category,
      genres: JSON.stringify(updatedMovie.genres || []),
      rating: updatedMovie.rating,
      posterUrl: updatedMovie.posterUrl || '',
      episodes: updatedMovie.episodes || null,
      notes: updatedMovie.notes || '',
    }
    const { error } = await supabase.from(TABLE).update(row).eq('id', updatedMovie.id)
    if (error) {
      console.error('Failed to update show:', error)
      alert('Failed to update show: ' + error.message)
      return
    }
    setMovies(movies.map(m => 
      m.id === updatedMovie.id ? { ...updatedMovie } : m
    ))
    setIsModalOpen(false)
    setEditingMovie(null)
  }

  // Delete a movie
  const deleteMovie = async (id) => {
    const { error } = await supabase.from(TABLE).delete().eq('id', id)
    if (error) {
      console.error('Failed to delete show:', error)
      alert('Failed to delete show: ' + error.message)
      return
    }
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
