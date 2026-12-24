import { useState } from 'react'
import './planner.css'
import './design.css'
import { PLACES } from './data/places'
import { useLocalStorage } from './hooks/useLocalStorage'
import PlaceCard from './components/PlaceCard'
import Itinerary from './components/Itinerary'
import BottomNav from './components/BottomNav'

// 겹치지 않는 id 를 만들어요.
const makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
const newDay = () => ({ id: makeId(), date: '', items: [] })

export default function TravelPlanner() {
  // 일정은 LocalStorage 에 저장돼서 새로고침해도 그대로 남아요.
  const [days, setDays] = useLocalStorage('travel-itinerary', [newDay()])
  const [activeDayId, setActiveDayId] = useState(null)
  const [region, setRegion] = useState('전체')
  const [tab, setTab] = useState('home')
  const [query, setQuery] = useState('')

  const regions = ['전체', ...new Set(PLACES.map((p) => p.region))]
  // 검색 화면에서만 글자로 거르고, 홈에서는 지역 필터만 써요.
  const keyword = tab === 'search' ? query.trim() : ''
  const shownPlaces = PLACES.filter(
    (p) => (region === '전체' || p.region === region) && p.name.includes(keyword),
  )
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

  // 홈과 검색 화면이 함께 쓰는 관광지 목록이에요.
  const placeList = (
    <>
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
    </>
  )

  return (
    <div className="phone">
      <div className="top-bar">✈️ 나만의 여행 플래너</div>

      <main className="screen">
        {tab === 'home' && (
          <>
            <h2 className="section-title">추천 여행지</h2>
            {placeList}
          </>
        )}

        {tab === 'search' && (
          <>
            <input
              className="search-box"
              placeholder="여행지 이름을 검색하세요"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {placeList}
          </>
        )}

        {tab === 'plan' && (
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
        )}

        {tab === 'settings' && (
          <section className="settings">
            <h2>설정</h2>
            <p>일정과 경비는 이 기기의 브라우저(LocalStorage)에 저장돼요.</p>
          </section>
        )}
      </main>

      <BottomNav tab={tab} onChange={setTab} />
    </div>
  )
}
