import { useEffect, useRef, useState } from 'react'
import './App.css'
import { MOODS } from './moods'
import { searchTracks } from './itunes'
import { useFavorites } from './hooks/useFavorites'
import MoodPicker from './components/MoodPicker'
import TrackCard from './components/TrackCard'

export default function App() {
  const [mood, setMood] = useState(MOODS[0])
  const [tracks, setTracks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [tab, setTab] = useState('recommend')
  const [playingId, setPlayingId] = useState(null)
  const audioRef = useRef(null)
  const { favorites, toggle, isFavorite } = useFavorites()

  // 오디오 객체를 한 번만 만들고, 곡이 끝나면 재생 상태를 되돌려요.
  useEffect(() => {
    const audio = new Audio()
    audio.onended = () => setPlayingId(null)
    audioRef.current = audio
    return () => audio.pause()
  }, [])

  // 기분이 바뀔 때마다 새 곡을 검색해요.
  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')

    searchTracks(mood.term, controller.signal)
      .then(setTracks)
      .catch((e) => {
        if (e.name !== 'AbortError') setError('곡을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.')
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [mood])

  function handlePlay(track) {
    const audio = audioRef.current
    if (playingId === track.id) {
      audio.pause()
      setPlayingId(null)
      return
    }
    audio.src = track.preview
    audio.play().catch(() => setPlayingId(null))
    setPlayingId(track.id)
  }

  const list = tab === 'recommend' ? tracks : favorites

  return (
    <div className="app" style={{ '--bg': mood.color }}>
      <header>
        <h1>🎵 기분별 음악 추천</h1>
        <p>지금 기분을 골라 보세요</p>
      </header>

      <MoodPicker moods={MOODS} selected={mood} onSelect={setMood} />

      <nav className="tabs">
        <button className={tab === 'recommend' ? 'active' : ''} onClick={() => setTab('recommend')}>
          추천 곡
        </button>
        <button className={tab === 'favorites' ? 'active' : ''} onClick={() => setTab('favorites')}>
          즐겨찾기 ({favorites.length})
        </button>
      </nav>

      {tab === 'recommend' && loading && <p className="status">불러오는 중...</p>}
      {tab === 'recommend' && error && <p className="status error">{error}</p>}
      {tab === 'favorites' && favorites.length === 0 && (
        <p className="status">아직 즐겨찾기한 곡이 없어요.</p>
      )}

      <section className="grid">
        {list.map((track) => (
          <TrackCard
            key={track.id}
            track={track}
            isFavorite={isFavorite(track.id)}
            onToggleFavorite={toggle}
            playingId={playingId}
            onPlay={handlePlay}
          />
        ))}
      </section>
    </div>
  )
}
