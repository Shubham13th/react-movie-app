import React from 'react'

const GenreFilter = ({ onGenreSelect }) => {
  const genres = [
    'Drama',
    'Crime',
    'Action',
    'Fantasy',
    'Western',
    'Science Fiction',
    'Thriller',
    'War',
    'Animation'
  ]

  const handleClick = (genre) => {
    onGenreSelect(genre)
  }

  return (
    <div className="genre-filter">
      <h2 className="filter-title">Filter by Genre</h2>

      <div className="genre-buttons">
        {genres.map((genre, index) => (
          <button
            key={index}
            className="genre-button"
            onClick={() => handleClick(genre)}
          >
            {genre}
          </button>
        ))}
      </div>
    </div>
  )
}

export default GenreFilter
