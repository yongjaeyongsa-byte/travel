import { useRef, useState } from 'react'

// 관광지를 옆으로 넘기는 슬라이드예요.
// 휴대폰은 손가락으로 밀고, 컴퓨터는 마우스로 끌어서 넘겨요.
export default function Carousel({ items }) {
  const trackRef = useRef(null)
  const drag = useRef({ active: false, startX: 0, startLeft: 0 })
  const [dragging, setDragging] = useState(false)

  function onPointerDown(e) {
    if (e.pointerType !== 'mouse') return // 터치는 브라우저의 기본 스와이프를 그대로 써요.
    drag.current = { active: true, startX: e.clientX, startLeft: trackRef.current.scrollLeft }
    setDragging(true)
  }

  function onPointerMove(e) {
    if (!drag.current.active) return
    // 마우스를 왼쪽으로 끌면 오른쪽 카드가 보이도록 거꾸로 빼요.
    trackRef.current.scrollLeft = drag.current.startLeft - (e.clientX - drag.current.startX)
  }

  function endDrag() {
    drag.current.active = false
    setDragging(false)
  }

  if (items.length === 0) return <p className="empty">이 지역에 추천 여행지가 없어요.</p>

  return (
    <div
      ref={trackRef}
      className={`carousel ${dragging ? 'dragging' : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
    >
      {items.map((place) => (
        <div key={place.id} className="slide">
          <div className="slide-emoji" aria-hidden="true">{place.emoji}</div>
          <strong>{place.name}</strong>
          <span>{place.region} · {place.category}</span>
        </div>
      ))}
    </div>
  )
}
