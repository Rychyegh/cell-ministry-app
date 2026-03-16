import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../domain/authStore'
import { useRegisterStore } from '../domain/registerStore'
import logo from '../assets/logo.png'

export function AppShell() {
  const { state, logout } = useAuth()
  const { data } = useRegisterStore()
  const navigate = useNavigate()

  const initials =
    (state.currentUser?.fullName || state.currentUser?.email || 'User')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join('') || 'U'

  return (
    <div className="appShell">
      <aside className="sidebar">
        <div className="brand">
          <img className="logoMark" src={logo} alt="Christ Embassy logo" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="brandTitle">CEYC</div>
            <div className="brandSub">Cell Register</div>
          </div>
        </div>

        <nav className="nav">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/database">Members</NavLink>
          <NavLink to="/weekly">Weekly Reports</NavLink>
          <NavLink to="/attendance">Attendance</NavLink>
          <NavLink to="/leaders">Profiles</NavLink>
          <NavLink to="/cell">Cell Structure</NavLink>
          <NavLink to="/print">Print</NavLink>
        </nav>

        <div style={{ height: 16 }} />
        <div className="card">
          <div className="muted" style={{ marginBottom: 10 }}>
            Signed in as <b>{state.currentUser?.email}</b>
          </div>
          <button
            className="btn"
            type="button"
            onClick={() => {
              logout()
              navigate('/auth/login')
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="content">
        <div className="topbar">
          <div className="topbarInner">
            <div className="topbarTitle">CEYC Cell Register</div>
            <div className="searchPill">
              <span style={{ opacity: 0.7 }}>⌕</span>
              <input placeholder="Search members or reports…" />
            </div>
            <div className="quarterBadge">{data.cellInfo.quarterLabel || 'Q4 2023'}</div>
            <div className="avatar" title={state.currentUser?.fullName || state.currentUser?.email || ''}>
              {initials}
            </div>
          </div>
        </div>
        <Outlet />
      </main>
    </div>
  )
}

