export function AttendancePage() {
  return (
    <div style={{ paddingTop: 12 }}>
      <div className="pageHeader">
        <div>
          <h1 style={{ fontSize: 34, letterSpacing: '-0.9px' }}>Service Attendance</h1>
          <div className="muted" style={{ marginTop: 4 }}>
            Marking attendance for the glory of the kingdom. Tracking every soul added to the flock with royal excellence.
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 0.85fr', gap: 14 }}>
        <div className="card">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btnPrimary" type="button" style={{ borderRadius: 999 }}>
              Members
            </button>
            <button className="btn" type="button" style={{ borderRadius: 999 }}>
              First-Timers
            </button>
            <button className="btn" type="button" style={{ borderRadius: 999 }}>
              Visitors
            </button>
          </div>

          <div style={{ height: 12 }} />
          <div className="card" style={{ background: 'var(--surface-low)', boxShadow: 'none' }}>
            <div style={{ fontWeight: 900, color: 'var(--text-h)' }}>Active Session</div>
            <div style={{ height: 10 }} />
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn btnPrimary" type="button" style={{ borderRadius: 999 }}>
                Sunday Service
              </button>
              <button className="btn" type="button" style={{ borderRadius: 999 }}>
                Wednesday Service
              </button>
              <button className="btn" type="button" style={{ borderRadius: 999 }}>
                Cell Meeting
              </button>
            </div>

            <div style={{ height: 14 }} />
            <div className="card tableCard" style={{ boxShadow: 'none', background: 'var(--surface)' }}>
              <table className="miniTable">
                <thead>
                  <tr>
                    <th>Member details</th>
                    <th>Cell group</th>
                    <th>Last seen</th>
                    <th>Attendance status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { initials: 'JA', name: 'John Adebayo', phone: '+234 802 334 1122', group: 'Wisdom Cell', seen: 'Sunday, Oct 22', on: true },
                    { initials: 'SE', name: 'Sarah Ezekiel', phone: '+234 803 445 6677', group: 'Grace Cell', seen: 'Wednesday, Oct 25', on: false },
                    { initials: 'MK', name: 'Michael Kolawole', phone: '+234 701 223 9988', group: 'Faith Cell', seen: 'Sunday, Oct 22', on: true },
                  ].map((m) => (
                    <tr key={m.name}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div
                            style={{
                              width: 38,
                              height: 38,
                              borderRadius: 14,
                              display: 'grid',
                              placeItems: 'center',
                              fontWeight: 900,
                              background: 'rgba(0,32,104,0.10)',
                              color: 'var(--primary)',
                            }}
                          >
                            {m.initials}
                          </div>
                          <div>
                            <div style={{ fontWeight: 900, color: 'var(--text-h)' }}>{m.name}</div>
                            <div className="muted">{m.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td className="muted">{m.group}</td>
                      <td className="muted">{m.seen}</td>
                      <td>
                        <button
                          className="btn"
                          type="button"
                          style={{
                            borderRadius: 999,
                            padding: '8px 12px',
                            background: m.on ? 'rgba(0,32,104,0.10)' : 'rgba(236,238,241,0.9)',
                          }}
                        >
                          {m.on ? 'Present' : 'Absent'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gap: 14 }}>
          <div className="card">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
              {[
                { label: 'Members', value: '142' },
                { label: 'First-timers', value: '24' },
                { label: 'Visitors', value: '12' },
              ].map((s) => (
                <div key={s.label} className="metricCard" style={{ boxShadow: 'none' }}>
                  <div className="metricTitle">{s.label}</div>
                  <div className="metricValue" style={{ fontSize: 26 }}>
                    {s.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="heroCard" style={{ borderRadius: 18 }}>
            <div className="heroKicker">Live Statistics</div>
            <div style={{ height: 12 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ fontWeight: 900 }}>Present Members</div>
              <div style={{ fontWeight: 900 }}>84%</div>
            </div>
            <div style={{ marginTop: 10 }} className="progressTrack">
              <div className="progressFill" style={{ width: '84%', background: 'rgba(204,167,48,0.95)' }} />
            </div>
            <div style={{ height: 12 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ fontWeight: 900 }}>New Souls Today</div>
              <div style={{ fontWeight: 900 }}>+12</div>
            </div>
            <div style={{ marginTop: 10 }} className="progressTrack">
              <div className="progressFill" style={{ width: '55%' }} />
            </div>
            <div style={{ height: 14 }} />
            <button
              className="btn"
              type="button"
              style={{ borderRadius: 14, background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.18)', color: 'white' }}
            >
              Download Detailed Summary
            </button>
          </div>

          <div className="card">
            <div style={{ fontWeight: 900, color: 'var(--text-h)' }}>Cell Performance</div>
            <div style={{ height: 10 }} />
            {[
              { cell: 'Wisdom Cell', pct: '98%' },
              { cell: 'Grace Cell', pct: '82%' },
              { cell: 'Faith Cell', pct: '75%' },
            ].map((r) => (
              <div key={r.cell} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: '10px 0', borderTop: '1px solid var(--border)' }}>
                <div className="muted" style={{ fontWeight: 800 }}>
                  {r.cell}
                </div>
                <span className="chip" style={{ borderColor: 'transparent' }}>
                  {r.pct} Attendance
                </span>
              </div>
            ))}
          </div>

          <button className="btn btnPrimary" type="button" style={{ justifyContent: 'center', padding: '12px 14px', borderRadius: 16 }}>
            + New Report
          </button>
        </div>
      </div>
    </div>
  )
}

