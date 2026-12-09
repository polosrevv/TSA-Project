import { useEffect, useState } from 'react'
import { getHealth } from './api/client'

type Status = { kind: 'loading' } | { kind: 'ok'; version: string } | { kind: 'down'; error: string }

export default function App() {
  const [status, setStatus] = useState<Status>({ kind: 'loading' })

  useEffect(() => {
    getHealth()
      .then((h) => setStatus({ kind: 'ok', version: h.version }))
      .catch((e: unknown) => setStatus({ kind: 'down', error: String(e) }))
  }, [])

  return (
    <main style={{ fontFamily: 'system-ui', padding: 32 }}>
      <h1>Codify</h1>
      {status.kind === 'loading' && <p>Checking API…</p>}
      {status.kind === 'ok' && <p>API is up (v{status.version})</p>}
      {status.kind === 'down' && <p>API is down: {status.error}</p>}
    </main>
  )
}
