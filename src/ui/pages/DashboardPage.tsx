export function DashboardPage() {
  const metrics = [
    { title: 'Cell Prayer', value: '48', sub: '/50 hrs', chip: { label: 'On Track', bg: 'rgba(204,167,48,0.22)', fg: '#5b4700' }, pct: 96 },
    { title: 'Membership', value: '112', sub: '/250', chip: { label: 'Action Req.', bg: 'rgba(239,68,68,0.14)', fg: '#7f1d1d' }, pct: 45 },
    { title: 'Attendance', value: '184', sub: '/wk', chip: { label: '88% Avg', bg: 'rgba(59,130,246,0.14)', fg: '#1e3a8a' }, pct: 88 },
    { title: 'Leadership', value: '12', sub: '/15 Trainees', chip: { label: 'Excellence', bg: 'rgba(204,167,48,0.22)', fg: '#5b4700' }, pct: 80 },
  ]

  return (
    <div style={{ paddingTop: 12 }}>
      <div className="pageHeader">
        <div>
          <h1 style={{ fontSize: 34, letterSpacing: '-0.9px' }}>Dashboard</h1>
          <div className="muted" style={{ marginTop: 4 }}>
            CEYC Targets — Measuring spiritual and numerical excellence
          </div>
        </div>
        <div className="toolbar">
          <button className="btn btnPrimary" type="button">
            + New Report
          </button>
        </div>
      </div>

      <div className="dashTopGrid">
        <div className="heroCard">
          <div className="heroKicker">Pursuit of Purpose</div>
          <div className="heroQuote">
            “Success is not what you have, but who you are. The pursuit of purpose is the discovery of the real you.”
          </div>
          <div className="heroAuthor">— Pastor Chris Oyakhilome</div>
        </div>

        <div className="card">
          <div className="sideInfoTitle">★ Vision & Mission</div>
          <div className="sideInfoBody">
            <h3>Our Vision</h3>
            <div className="muted">
              To take the divine presence of God to the nations and peoples of the world and to demonstrate the character
              of the spirit.
            </div>
            <h3>Our Purpose</h3>
            <div className="muted">
              To bring them into their inheritance, making them become what God destined them to be.
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: 14 }} />
      <div className="metricGrid">
        {metrics.map((m) => (
          <div key={m.title} className="metricCard">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
              <div className="metricTitle">{m.title}</div>
              <span className="chip" style={{ background: m.chip.bg, color: m.chip.fg, borderColor: 'transparent' }}>
                {m.chip.label}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'baseline' }}>
              <div className="metricValue">{m.value}</div>
              <div className="muted">{m.sub}</div>
            </div>
            <div style={{ marginTop: 12 }}>
              <div className="progressTrack">
                <div className="progressFill" style={{ width: `${m.pct}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 14 }} />
      <div className="card tableCard">
        <div className="tableHeader">
          <div>
            <div className="tableHeaderTitle">Weekly Progress</div>
            <div className="muted">Detailed performance for the current month</div>
          </div>
          <div className="toolbar">
            <button className="btn" type="button">
              Export PDF
            </button>
            <button className="btn btnPrimary" type="button">
              New Record
            </button>
          </div>
        </div>
        <table className="miniTable">
          <thead>
            <tr>
              <th>Week period</th>
              <th>Prayer (hrs)</th>
              <th>Souls won</th>
              <th>Attendance</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div style={{ fontWeight: 900, color: 'var(--text-h)' }}>Week 1: Nov 01 - Nov 07</div>
                <div className="muted">Foundation Period</div>
              </td>
              <td>12.5</td>
              <td>08</td>
              <td>182</td>
              <td>
                <span className="statusDot" style={{ background: 'rgba(59,130,246,0.9)' }} />
                <span style={{ fontWeight: 800, color: 'rgba(59,130,246,1)' }}>Complete</span>
              </td>
            </tr>
            <tr>
              <td>
                <div style={{ fontWeight: 900, color: 'var(--text-h)' }}>Week 2: Nov 08 - Nov 14</div>
                <div className="muted">Evangelism Focus</div>
              </td>
              <td>15.0</td>
              <td>14</td>
              <td>195</td>
              <td>
                <span className="statusDot" style={{ background: 'rgba(204,167,48,0.95)' }} />
                <span style={{ fontWeight: 800, color: '#5b4700' }}>Processing</span>
              </td>
            </tr>
            <tr>
              <td>
                <div style={{ fontWeight: 900, color: 'var(--text-h)', opacity: 0.55 }}>Week 3: Nov 15 - Nov 21</div>
                <div className="muted">Current Week</div>
              </td>
              <td style={{ opacity: 0.55 }}>—</td>
              <td style={{ opacity: 0.55 }}>—</td>
              <td style={{ opacity: 0.55 }}>—</td>
              <td style={{ opacity: 0.55, fontWeight: 900 }}>Scheduled</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

