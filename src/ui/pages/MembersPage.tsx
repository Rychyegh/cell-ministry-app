const members = [
  {
    initials: 'EK',
    name: 'Emmanuel Kalu',
    phone: '+234 801 234 5678',
    residence: 'Lekki Phase 1\nBlock 4, Flat 12',
    important: 'May 14th\nJoined Jan 2021',
    foundation: { label: 'Completed', tone: 'success' as const },
    role: 'Cell Leader',
  },
  {
    initials: 'SO',
    name: 'Sarah Okon',
    phone: '+234 703 987 6543',
    residence: 'Victoria Island\nAdeola Odeku St.',
    important: 'Oct 29th\nJoined Sept 2023',
    foundation: { label: 'In progress', tone: 'warn' as const },
    role: 'Member',
  },
  {
    initials: 'DA',
    name: 'David Adeyemi',
    phone: '+234 812 444 0000',
    residence: 'Ikeja Gra\nIsaac John Street',
    important: 'Dec 12th\nJoined Nov 2023',
    foundation: { label: 'Yet to enroll', tone: 'danger' as const },
    role: 'Member',
  },
  {
    initials: 'CP',
    name: 'Chinelo Peters',
    phone: '+234 905 111 2222',
    residence: 'Surulere\nAdeniran Ogunsanya',
    important: 'Jan 04th\nJoined Feb 2022',
    foundation: { label: 'Completed', tone: 'success' as const },
    role: 'Deaconess',
  },
]

function pillStyle(tone: 'success' | 'warn' | 'danger') {
  if (tone === 'success') return { background: 'rgba(34,197,94,0.14)', color: '#166534' }
  if (tone === 'warn') return { background: 'rgba(204,167,48,0.18)', color: '#5b4700' }
  return { background: 'rgba(239,68,68,0.12)', color: '#7f1d1d' }
}

export function MembersPage() {
  return (
    <div style={{ paddingTop: 12 }}>
      <div className="pageHeader">
        <div>
          <h1 style={{ fontSize: 34, letterSpacing: '-0.9px' }}>Members</h1>
          <div className="muted" style={{ marginTop: 4 }}>
            Manage your cell database like the Stitch “Members” screen.
          </div>
        </div>
        <div className="toolbar">
          <button className="btn" type="button">
            Export CSV
          </button>
          <button className="btn btnPrimary" type="button">
            + New Member
          </button>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="searchPill" style={{ maxWidth: 560 }}>
            <span style={{ opacity: 0.7 }}>⌕</span>
            <input placeholder="Search members by name or cell group…" />
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="muted" style={{ fontWeight: 700 }}>
              Filter by Foundation School:
            </span>
            {['All Members', 'Completed', 'In progress', 'Yet to enroll'].map((t, idx) => (
              <button key={t} className={`btn ${idx === 0 ? 'btnPrimary' : ''}`} type="button" style={{ borderRadius: 999 }}>
                {t}
              </button>
            ))}
            <button className="btn" type="button" style={{ borderRadius: 999 }}>
              More Filters
            </button>
          </div>
        </div>

        <div style={{ height: 14 }} />
        <div className="card tableCard" style={{ boxShadow: 'none' }}>
          <table className="miniTable">
            <thead>
              <tr>
                <th>Member details</th>
                <th>Residence</th>
                <th>Important dates</th>
                <th>Foundation school</th>
                <th>Role</th>
                <th style={{ width: 90 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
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
                  <td className="muted" style={{ whiteSpace: 'pre-line' }}>
                    {m.residence}
                  </td>
                  <td className="muted" style={{ whiteSpace: 'pre-line' }}>
                    {m.important}
                  </td>
                  <td>
                    <span className="chip" style={{ ...pillStyle(m.foundation.tone), borderColor: 'transparent' }}>
                      {m.foundation.label}
                    </span>
                  </td>
                  <td>
                    <span className="chip">{m.role}</span>
                  </td>
                  <td>
                    <button className="btn" type="button" style={{ borderRadius: 12, padding: '8px 10px' }}>
                      ⋮
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div className="muted">Showing 1 to {members.length} of 1,284 members</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn" type="button">
                ‹
              </button>
              {[1, 2, 3].map((n) => (
                <button key={n} className={`btn ${n === 1 ? 'btnPrimary' : ''}`} type="button">
                  {n}
                </button>
              ))}
              <button className="btn" type="button">
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

