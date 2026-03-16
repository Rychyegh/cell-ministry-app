import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../domain/authStore'
import logo from '../../assets/logo.png'

export function LoginPage() {
  const { login } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const from = (loc.state as any)?.from?.pathname || '/dashboard'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  return (
    <div className="authSplit">
      <section className="authLeft">
        <div className="authLeftInner">
          <div className="authBadge">
            <img className="authBadgeLogo" src={logo} alt="CEYC logo" />
            <span>CEYC</span>
          </div>

          <h1 className="authHeroTitle">
            Excellence in <span className="gold">Ministry</span>,<br />
            Precision in Growth.
          </h1>

          <p className="authHeroText">
            Access your cell records and manage your spiritual community with the grace and authority of Christ Embassy
            Youth Church (airport city).
          </p>

          <div className="authLeftFooterCard">
            <img className="logoMark" src={logo} alt="Christ Embassy logo" />
            <div>
              <div style={{ fontWeight: 800, color: 'rgba(255,255,255,0.94)' }}>Secure Leadership Portal</div>
              <div style={{ opacity: 0.75, fontSize: 12 }}>Encrypted data & print-ready reporting</div>
            </div>
          </div>
        </div>
      </section>

      <section className="authRight">
        <div className="authPanel">
          <div className="authPanelTopKicker">Christ Embassy Cell Register</div>
          <div className="authPanelTitle">Welcome Back</div>
          <p className="muted authPanelSub">Please enter your credentials to access the ledger.</p>

          <div className="card authCard">
            <div className="field">
              <label>Email Address</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                autoComplete="email"
                placeholder="pastor.name@ceyc.org"
              />
            </div>

            <div style={{ height: 12 }} />
            <div className="field">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'baseline' }}>
                <label>Password</label>
                <span className="muted" style={{ fontSize: 12 }}>
                  Forgot Password?
                </span>
              </div>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                autoComplete="current-password"
                placeholder="••••••••••"
              />
            </div>

            {error ? (
              <div style={{ marginTop: 12, color: '#b91c1c', fontSize: 13, fontWeight: 700 }}>{error}</div>
            ) : null}

            <div className="authActions">
              <button
                className="btn btnPrimary"
                type="button"
                disabled={busy}
                onClick={async () => {
                  setBusy(true)
                  setError(null)
                  try {
                    const res = await login({ email, password })
                    if (!res.ok) setError(res.message)
                    else nav(from, { replace: true })
                  } finally {
                    setBusy(false)
                  }
                }}
                style={{ width: '100%', justifyContent: 'center', padding: '12px 14px', borderRadius: 14 }}
              >
                {busy ? 'Signing in…' : 'Sign In to Registry →'}
              </button>
            </div>

            <div className="authFooterLink muted">
              Not a registered leader yet? <Link to="/auth/signup">Sign up as a new leader</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

