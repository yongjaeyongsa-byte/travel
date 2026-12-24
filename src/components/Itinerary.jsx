import { PLACES } from '../data/places'

const won = (n) => `${Number(n || 0).toLocaleString()}원`
const sumCost = (items) => items.reduce((sum, item) => sum + Number(item.cost || 0), 0)

// 날짜별 여행 일정과 예상 경비를 보여주고 고칠 수 있게 해요.
export default function Itinerary({
  days,
  activeDayId,
  onSelectDay,
  onAddDay,
  onRemoveDay,
  onChangeDate,
  onChangeMemo,
  onRemoveItem,
  onChangeCost,
}) {
  const total = days.reduce((sum, day) => sum + sumCost(day.items), 0)

  return (
    <section className="itinerary">
      <div className="itinerary-head">
        <h2>내 여행 일정</h2>
        <button onClick={onAddDay}>+ 날짜 추가</button>
      </div>

      {days.length === 0 && <p className="empty">날짜를 추가해서 일정을 짜 보세요.</p>}

      {days.map((day, index) => {
        const active = day.id === activeDayId
        return (
          <div key={day.id} className={`day-box ${active ? 'active' : ''}`}>
            <div className="day-title">
              <strong>{index + 1}일차</strong>
              <input
                type="date"
                value={day.date}
                onChange={(e) => onChangeDate(day.id, e.target.value)}
                aria-label={`${index + 1}일차 날짜`}
              />
              <button className={active ? 'active' : ''} onClick={() => onSelectDay(day.id)}>
                {active ? '담는 중' : '여기에 담기'}
              </button>
              <button className="danger" onClick={() => onRemoveDay(day.id)}>삭제</button>
            </div>

            {day.items.length === 0 && <p className="empty">아직 담긴 곳이 없어요.</p>}

            <ul>
              {day.items.map((item) => {
                const place = PLACES.find((p) => p.id === item.placeId)
                if (!place) return null
                return (
                  <li key={item.uid}>
                    <span>{place.emoji} {place.name}</span>
                    <input
                      type="number"
                      min="0"
                      step="1000"
                      value={item.cost}
                      onChange={(e) => onChangeCost(day.id, item.uid, e.target.value)}
                      aria-label={`${place.name} 예상 경비`}
                    />
                    <button className="danger" onClick={() => onRemoveItem(day.id, item.uid)}>✕</button>
                  </li>
                )
              })}
            </ul>

            <p className="day-cost">이날 경비: {won(sumCost(day.items))}</p>

            <textarea
              className="day-memo"
              placeholder="이날의 메모 (준비물, 맛집 등)"
              value={day.memo || ''}
              onChange={(e) => onChangeMemo(day.id, e.target.value)}
              aria-label={`${index + 1}일차 메모`}
            />
          </div>
        )
      })}

      <p className="total-cost">총 예상 경비: {won(total)}</p>
    </section>
  )
}
