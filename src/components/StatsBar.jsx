function StatsBar({ movies }) {
  const totalMovies = movies.length
  const averageRating = movies.length > 0 
    ? (movies.reduce((sum, m) => sum + m.rating, 0) / movies.length).toFixed(1)
    : 0
  const kdramaCount = movies.filter(m => m.category === 'kdrama').length
  const completedThisMonth = movies.filter(m => {
    const addedDate = new Date(m.dateAdded)
    const now = new Date()
    return addedDate.getMonth() === now.getMonth() && 
           addedDate.getFullYear() === now.getFullYear()
  }).length

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <div className="stat-value">{totalMovies}</div>
        <div className="stat-label">Total Watched</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{averageRating}</div>
        <div className="stat-label">Avg. Rating</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{kdramaCount}</div>
        <div className="stat-label">K-Dramas</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{completedThisMonth}</div>
        <div className="stat-label">This Month</div>
      </div>
    </div>
  )
}

export default StatsBar
