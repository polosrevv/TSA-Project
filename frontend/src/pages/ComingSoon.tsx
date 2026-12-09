import { Link, useSearchParams } from 'react-router'
import { Button } from '../components/Button'

// Temporary page for routes that the next feature (auth + class codes) will build.
export default function ComingSoon({ title }: { title: string }) {
  const [params] = useSearchParams()
  const code = params.get('code')

  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
      <div style={{ textAlign: 'center', display: 'grid', gap: 16, justifyItems: 'center' }}>
        <Link to="/" style={{ fontWeight: 700, fontSize: 24, letterSpacing: '-0.03em' }}>
          codify
        </Link>
        <h1 style={{ fontSize: 48, letterSpacing: '-0.04em' }}>{title}</h1>
        {code && (
          <p style={{ fontFamily: 'var(--font-mono)' }}>
            Class code: <strong>{code}</strong>
          </p>
        )}
        <p style={{ color: 'var(--muted)' }}>This page is coming in the next feature.</p>
        <Button to="/" variant="secondary">
          Back home
        </Button>
      </div>
    </main>
  )
}
