// 화면 아래 고정 메뉴예요. 버튼을 누르면 onChange 로 화면 이름을 알려 줘요.
const TABS = [
  { id: 'home', label: '홈', icon: '🏠' },
  { id: 'search', label: '검색', icon: '🔍' },
  { id: 'plan', label: '내 일정', icon: '📅' },
  { id: 'settings', label: '설정', icon: '⚙️' },
]

export default function BottomNav({ tab, onChange }) {
  return (
    <nav className="bottom-nav">
      {TABS.map((t) => (
        <button key={t.id} className={t.id === tab ? 'on' : ''} onClick={() => onChange(t.id)}>
          <span className="icon" aria-hidden="true">{t.icon}</span>
          {t.label}
        </button>
      ))}
    </nav>
  )
}
