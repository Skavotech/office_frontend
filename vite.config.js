import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), '')
  const apiUrl = env.VITE_API_URL?.trim()

  if (command === 'build' && mode === 'production') {
    if (!apiUrl) {
      throw new Error('VITE_API_URL must be set before building for production.')
    }

    let parsedApiUrl
    try {
      parsedApiUrl = new URL(apiUrl)
    } catch {
      throw new Error('VITE_API_URL must be a valid absolute URL.')
    }

    if (
      parsedApiUrl.protocol !== 'https:' ||
      ['localhost', '127.0.0.1'].includes(parsedApiUrl.hostname)
    ) {
      throw new Error('Production VITE_API_URL must use HTTPS and a public hostname.')
    }
  }

  return {
    plugins: [react()],
    resolve: {
      alias: {
        react: fileURLToPath(new URL('./node_modules/react', import.meta.url)),
        'react-dom': fileURLToPath(new URL('./node_modules/react-dom', import.meta.url)),
      },
    },
  }
})
