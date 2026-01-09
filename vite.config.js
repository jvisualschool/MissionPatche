import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// /PATCH/ 경로에 배포되도록 base 경로 설정
export default defineConfig({
  plugins: [react()],
  base: '/PATCH/',
})
