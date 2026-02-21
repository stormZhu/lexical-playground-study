import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import viteCopyExcalidrawAssets from './viteCopyExcalidrawAssets'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    ...viteCopyExcalidrawAssets(),
  ],
})
