// 기분 버튼 목록이에요. 누르면 선택한 기분이 바뀌어요.
export default function MoodPicker({ moods, selected, onSelect }) {
  return (
    <div className="moods">
      {moods.map((m) => (
        <button
          key={m.id}
          className={`mood ${m.id === selected.id ? 'selected' : ''}`}
          onClick={() => onSelect(m)}
        >
          <span>{m.emoji}</span>
          {m.label}
        </button>
      ))}
    </div>
  )
}
