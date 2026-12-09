import { Link, useSearchParams } from 'react-router'
import { Button } from '../components/Button'
import { Logo } from '../components/Logo'

// Temporary page for routes that the next feature (auth + class codes) will build.
// It points visitors (and judges) back to the parts of the site they can already try.
export default function ComingSoon({ title }: { title: string }) {
  const [params] = useSearchParams()
  const code = params.get('code')

  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
      <div style={{ textAlign: 'center', display: 'grid', gap: 16, justifyItems: 'center', maxWidth: 520 }}>
        <Logo />
        <h1 style={{ fontSize: 48, letterSpacing: '-0.04em' }}>{title}</h1>
        {code && (
          <p>
            We saved your class code <strong style={{ fontFamily: 'var(--font-mono)' }}>{code}</strong>.
          </p>
        )}
        <p style={{ color: 'var(--muted)', lineHeight: 1.5 }}>
          Accounts and classes are the next thing we’re building, so this page isn’t open yet. In the meantime you can
          try the <Link to="/#how-it-works" style={{ textDecoration: 'underline' }}>practice demo</Link> or{' '}
          <Link to="/#the-model" style={{ textDecoration: 'underline' }}>see how the model decides</Link>.
        </p>
        <Button to="/" variant="secondary">
          Back to the home page
        </Button>
      </div>
    </main>
  )
}
