// 곡 한 개를 카드 형태로 보여줘요.
export default function TrackCard({ track, isFavorite, onToggleFavorite, playingId, onPlay }) {
  const isPlaying = playingId === track.id

  return (
    <article className="card">
      <img src={track.artwork} alt={`${track.title} 앨범 이미지`} />
      <h3>{track.title}</h3>
      <p>{track.artist}</p>
      <div className="card-actions">
        <button onClick={() => onPlay(track)}>{isPlaying ? '⏸ 정지' : '▶ 미리 듣기'}</button>
        <button
          className={isFavorite ? 'fav on' : 'fav'}
          onClick={() => onToggleFavorite(track)}
          aria-pressed={isFavorite}
        >
          {isFavorite ? '★ 해제' : '☆ 즐겨찾기'}
        </button>
      </div>
    </article>
  )
}
