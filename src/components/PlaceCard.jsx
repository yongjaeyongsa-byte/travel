// 관광지 한 곳을 카드 형태로 보여줘요. 하트를 누르면 찜 목록에 담겨요.
export default function PlaceCard({ place, onAdd, liked, onToggleLike }) {
  return (
    <article className="place-card">
      <button
        className={`like-btn ${liked ? 'on' : ''}`}
        onClick={() => onToggleLike(place.id)}
        aria-label={liked ? '찜 취소' : '찜하기'}
      >
        {liked ? '♥' : '♡'}
      </button>
      <div className="place-emoji" aria-hidden="true">{place.emoji}</div>
      <h3>{place.name}</h3>
      <p className="place-meta">{place.region} · {place.category}</p>
      <p className="place-desc">{place.description}</p>
      <p className="place-cost">예상 {place.cost.toLocaleString()}원</p>
      <button className="primary" onClick={() => onAdd(place)}>+ 일정에 담기</button>
    </article>
  )
}
