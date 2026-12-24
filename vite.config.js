import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' 로 두면 GitHub Pages 의 하위 경로(/저장소이름/)에서도 파일을 정상적으로 불러와요.
export default defineConfig({
  plugins: [react()],
  base: './',
})
