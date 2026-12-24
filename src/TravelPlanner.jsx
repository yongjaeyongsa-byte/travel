import { useState } from 'react'
import './planner.css'
import { PLACES } from './data/places'
import { useLocalStorage } from './hooks/useLocalStorage'
import PlaceCard from './components/PlaceCard'
import Itinerary from './components/Itinerary'

// 겹치지 않는 id 를 만들어요.
const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
const newDay = () => ({ id: makeId(), date: '', items: [] })

export default function TravelPlanner() {
  // 일정은 LocalStorage 에 저장돼서 새로고침해도 그대로 남아요.
  const [days, setDays] = useLocalStorage('travel-itinerary', [newDay()])
  const [activeDayId, setActiveDayId] = useState(null)
  const [region, setRegion] = useState('전체')

  const regions = ['전체', ...new Set(PLACES.map((p) => p.region))]
  const shownPlaces = region === '전체' ? PLACES : PLACES.filter((p) => p.region === region)
  // 선택한 날이 없으면 첫 번째 날에 담아요.
  const currentId = days.some((d) => d.id === activeDayId) ? activeDayId : days[0]?.id

  function addPlace(place) {
    if (!currentId) return
    setDays((prev) =>
      prev.map((day) =>
        day.id === currentId
          ? { ...day, items: [...day.items, { uid: makeId(), placeId: place.id, cost: place.cost }] }
          : day,
      ),
    )
  }

  function addDay() {
    const day = newDay()
    setDays((prev) => [...prev, day])
    setActiveDayId(day.id)
  }

  function removeDay(dayId) {
    setDays((prev) => prev.filter((d) => d.id !== dayId))
  }

  function changeDate(dayId, date) {
    setDays((prev) => prev.map((d) => (d.id === dayId ? { ...d, date } : d)))
  }

  function removeItem(dayId, uid) {
    setDays((prev) =>
      prev.map((d) => (d.id === dayId ? { ...d, items: d.items.filter((i) => i.uid !== uid) } : d)),
    )
  }

  function changeCost(dayId, uid, value) {
    setDays((prev) =>
      prev.map((d) =>
        d.id === dayId
          ? {
              ...d,
              items: d.items.map((i) => (i.uid === uid ? { ...i, cost: Number(value) || 0 } : i)),
            }
          : d,
      ),
    )
  }

  return (
    <div className="app">
      <header>
        <h1>✈️ 나만의 여행 플래너</h1>
        <p>관광지를 골라 날짜별 일정과 예상 경비를 짜 보세요</p>
      </header>

      <div className="layout">
        <section>
          <div className="region-tabs">
            {regions.map((r) => (
              <button key={r} className={r === region ? 'active' : ''} onClick={() => setRegion(r)}>
                {r}
              </button>
            ))}
          </div>
          <div className="place-grid">
            {shownPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} onAdd={addPlace} />
            ))}
          </div>
        </section>

        <Itinerary
          days={days}
          activeDayId={currentId}
          onSelectDay={setActiveDayId}
          onAddDay={addDay}
          onRemoveDay={removeDay}
          onChangeDate={changeDate}
          onRemoveItem={removeItem}
          onChangeCost={changeCost}
        />
      </div>
    </div>
  )
}
