import React, { useState } from 'react'
import MovieList from './components/MovieList'
import GenreFilter from './components/GenreFilter'
import './App.css'

const App = () => {
  const [selectedGenre, setSelectedGenre] = useState(null)

  return (
    <div className="app-container">
      <h1 className="app-title">Top 15 Movies of All Time</h1>
      <GenreFilter onGenreSelect={setSelectedGenre} />
      <MovieList selectedGenre={selectedGenre} />
    </div>
  )
}

export default App
