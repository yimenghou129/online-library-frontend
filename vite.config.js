import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // 使用相对路径，刷新或从子路径/本地打开时资源能正确加载
  base: './',
})
