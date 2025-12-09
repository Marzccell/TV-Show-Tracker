# 🎬 K-Drama & Movie Tracker

A beautiful React-based web application to track your favorite K-dramas, K-movies, Hollywood movies, and more with ratings and genre classification.

![React](https://img.shields.io/badge/React-18.2.0-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0.0-646cff?logo=vite)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-f7df1e?logo=javascript)

## ✨ Features

- 📝 **Add/Edit/Delete Movies** - Full CRUD operations for your movie collection
- ⭐ **5-Star Rating System** - Rate your watched content with visual stars
- 🏷️ **Categories** - K-Drama, K-Movie, Hollywood, Anime, and Other
- 🎭 **11 Genres** - Action, Romance, Comedy, Drama, Thriller, Horror, Sci-Fi, Fantasy, Mystery, Adventure, Historical
- 🔍 **Real-time Search** - Quickly find movies by title
- 🔄 **Smart Filters** - Filter by category and multiple genres
- 📊 **Statistics Dashboard** - View your watching stats at a glance
- 💾 **Auto-save** - Data persists in browser's localStorage
- 📱 **Responsive Design** - Works beautifully on desktop and mobile
- 🎨 **Premium Dark Theme** - Eye-catching design with glassmorphism and gradients

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/kdrama-tracker.git
cd kdrama-tracker
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 🛠️ Built With

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with custom properties and animations
- **localStorage** - Client-side data persistence

## 📁 Project Structure

```
K_Drama Tracker/
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Search bar and add button
│   │   ├── Sidebar.jsx      # Category and genre filters
│   │   ├── MovieGrid.jsx    # Grid layout for movies
│   │   ├── MovieCard.jsx    # Individual movie card
│   │   ├── MovieModal.jsx   # Add/edit form
│   │   └── StatsBar.jsx     # Statistics dashboard
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies
└── vite.config.js           # Vite configuration
```

## 🎨 Design Features

- Dark theme with purple/pink gradient accents
- Glassmorphism effects on cards and modals
- Smooth hover animations and transitions
- Animated background gradients
- Custom scrollbar styling
- Responsive grid layout

## 📝 Usage

1. Click **"Add New"** to add a movie/drama
2. Fill in the details (title, year, category, genres, rating, etc.)
3. Click **"Add Entry"** to save
4. Use the sidebar to filter by category or genre
5. Use the search bar to find specific titles
6. Hover over a card and click the edit/delete buttons to modify entries

## 🌐 Deployment

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

You can deploy the `dist` folder to any static hosting service like:
- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Your Name - [@your_github](https://github.com/YOUR_USERNAME)

---

⭐ Star this repo if you find it helpful!
