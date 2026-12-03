
import { createContext, useContext, useEffect, useState } from 'react'

const WatchlistContext = createContext(null)

function getSavedWatchlist() {
  try {
    const saved = localStorage.getItem('cinescope-watchlist')
    return saved ? JSON.parse(saved) : []
  } catch (error) {
    console.error('Failed to read watchlist:', error)
    return []
  }
}

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(getSavedWatchlist)

  useEffect(() => {
    localStorage.setItem(
      'cinescope-watchlist',
      JSON.stringify(watchlist)
    )
  }, [watchlist])

  function addToWatchlist(movie) {
    setWatchlist((current) => {
      const alreadyExists = current.some(
        (item) => item.id === movie.id
      )

      if (alreadyExists) return current

      return [...current, movie]
    })
  }

  function removeFromWatchlist(movieId) {
    setWatchlist((current) =>
      current.filter((movie) => movie.id !== movieId)
    )
  }

  function isInWatchlist(movieId) {
    return watchlist.some((movie) => movie.id === movieId)
  }

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  )
}

export function useWatchlist() {
  const context = useContext(WatchlistContext)

  if (!context) {
    throw new Error(
      'useWatchlist must be used inside WatchlistProvider'
    )
  }

  return context
}
