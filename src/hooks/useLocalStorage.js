import { useEffect, useState } from 'react'

// 값을 LocalStorage 에 저장하고, 새로고침해도 다시 불러와요.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  // value 가 바뀔 때마다 LocalStorage 에 저장해요.
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
