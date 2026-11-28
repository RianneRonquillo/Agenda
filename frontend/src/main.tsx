import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'

function App() {
  const [connection, setConnection] = useState('Connecting…')

  useEffect(() => {
    const controller = new AbortController()
    async function checkConnection() {
      try {
        const response = await fetch('/api/health', { signal: controller.signal })
        if (!response.ok || (await response.json())?.status !== 'ok') {
          throw new Error('Unexpected health response')
        }
        setConnection('API connected')
      } catch {
        if (!controller.signal.aborted) setConnection('API unavailable')
      }
    }
    void checkConnection()
    return () => controller.abort()
  }, [])

  return <main><h1>Agenda</h1><p role="status">{connection}</p></main>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
