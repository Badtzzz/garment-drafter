import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANT: Replace 'garment-drafter' with whatever you named your GitHub repository
  base: '/garment-drafter/', 
})