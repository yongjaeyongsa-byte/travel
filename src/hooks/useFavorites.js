import { useEffect, useState } from 'react'

const STORAGE_KEY = 'mood-music-favorites'

// 즐겨찾기 목록을 LocalStorage 에 저장하고 불러오는 커스텀 훅이에요.
export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
    } catch {
      return []
    }
  })

  // favorites 가 바뀔 때마다 LocalStorage 에 저장해요.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const toggle = (track) => {
    setFavorites((prev) =>
      prev.some((f) => f.id === track.id)
        ? prev.filter((f) => f.id !== track.id)
        : [...prev, track],
    )
  }

  const isFavorite = (id) => favorites.some((f) => f.id === id)

  return { favorites, toggle, isFavorite }
}
