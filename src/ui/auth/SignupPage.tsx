import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../domain/authStore'
import logo from '../../assets/logo.png'

export function SignupPage() {
  const { signup } = useAuth()
  const nav = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [role, setRole] = useState<'Fellowship Leader' | 'Senior Cell Leader' | 'Cell Leader'>('Fellowship Leader')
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
            Excellence in <span className="gold">Ministry</span><br />
            Oversight.
          </h1>

          <p className="authHeroText">
            Join the global network of leaders dedicated to spiritual growth and administrative precision. Register your
            cell to begin the journey of digital stewardship.
          </p>

          <div className="authLeftFooterCard">
            <img className="logoMark" src={logo} alt="Christ Embassy logo" />
            <div>
              <div style={{ fontWeight: 800, color: 'rgba(255,255,255,0.94)' }}>Secure Leadership Portal</div>
              <div style={{ opacity: 0.75, fontSize: 12 }}>Encrypted data & real-time reporting</div>
            </div>
          </div>
        </div>
      </section>

      <section className="authRight">
        <div className="authPanel">
          <div className="authPanelTitle" style={{ marginTop: 0 }}>
            Begin Your Stewardship
          </div>
          <p className="muted authPanelSub">Complete the form below to create your leader profile.</p>

          <div className="card authCard">
            <div className="field">
              <label>Full name</label>
              <input value={fullName} onChange={(e) => setFullName(e.target.value)} autoComplete="name" placeholder="Pastor Chris" />
            </div>

            <div style={{ height: 12 }} />
            <div className="field">
              <label>Email address</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" placeholder="leader@ceyc.org" />
            </div>

            <div style={{ height: 12 }} />
            <div className="field">
              <label>Ministerial role</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
                {(['Fellowship Leader', 'Senior Cell Leader', 'Cell Leader'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`btn ${role === r ? 'btnPrimary' : ''}`}
                    onClick={() => setRole(r)}
                    style={{ justifyContent: 'center', borderRadius: 14, padding: '12px 10px' }}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ height: 12 }} />
            <div className="authRow2">
              <div className="field">
                <label>Password</label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                />
              </div>
              <div className="field">
                <label>Confirm</label>
                <input
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                />
              </div>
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
                    if (password !== confirm) {
                      setError('Passwords do not match.')
                      return
                    }
                    const res = await signup({ fullName, email, password })
                    if (!res.ok) setError(res.message)
                    else nav('/dashboard', { replace: true })
                  } finally {
                    setBusy(false)
                  }
                }}
                style={{ width: '100%', justifyContent: 'center', padding: '12px 14px', borderRadius: 14 }}
              >
                {busy ? 'Creating…' : 'Sign Up →'}
              </button>
            </div>

            <div className="authFooterLink muted">
              Already have an account? <Link to="/auth/login">Sign in</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

