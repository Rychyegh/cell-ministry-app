export function ProfilesPage() {
  return (
    <div style={{ paddingTop: 12 }}>
      <div className="pageHeader">
        <div>
          <h1 style={{ fontSize: 34, letterSpacing: '-0.9px' }}>Leader Profiles</h1>
          <div className="muted" style={{ marginTop: 4 }}>
            Managing spiritual authority and leadership growth.
          </div>
        </div>
        <div className="toolbar">
          <button className="btn" type="button">
            Export Register
          </button>
          <button className="btn btnPrimary" type="button">
            + Appoint Leader
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 0.9fr', gap: 14 }}>
        <div className="card">
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div
              style={{
                width: 104,
                height: 104,
                borderRadius: 22,
                background: 'linear-gradient(135deg, rgba(204,167,48,0.28), rgba(0,32,104,0.12))',
                border: '1px solid var(--border)',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 900,
                color: 'var(--primary)',
              }}
            >
              Photo
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ fontFamily: 'var(--heading)', fontWeight: 900, fontSize: 26, letterSpacing: '-0.6px' }}>
                  Bro. Emmanuel Adebayo
                </div>
                <span className="chip" style={{ borderColor: 'transparent', background: 'rgba(204,167,48,0.18)', color: '#5b4700' }}>
                  Excellence Rating 98%
                </span>
              </div>
              <div className="muted" style={{ marginTop: 2, fontWeight: 700 }}>
                Zonal Coordinator • Region 1
              </div>
              <div style={{ height: 12 }} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10 }}>
                {[
                  ['Joined', 'Jan 12, 2018'],
                  ['Born Again', 'Mar 24, 2015'],
                  ['Baptized', 'Apr 05, 2015'],
                  ['Holy Spirit', 'Apr 06, 2015'],
                ].map(([k, v]) => (
                  <div key={k} className="metricCard" style={{ boxShadow: 'none', background: 'var(--surface-low)' }}>
                    <div className="metricTitle">{k}</div>
                    <div style={{ marginTop: 6, fontWeight: 900, color: 'var(--text-h)' }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ height: 14 }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: 12 }}>
            <div className="metricCard" style={{ boxShadow: 'none', background: 'var(--surface-low)' }}>
              <div className="metricTitle">Residence</div>
              <div className="muted" style={{ marginTop: 8 }}>
                24th Celestial Way, Lekki Phase 1, Lagos, Nigeria
              </div>
            </div>
            <div className="metricCard" style={{ boxShadow: 'none', background: 'var(--surface-low)' }}>
              <div className="metricTitle">Occupation</div>
              <div className="muted" style={{ marginTop: 8 }}>
                Senior Project Architect, BuildRight Ltd.
              </div>
            </div>
            <div className="metricCard" style={{ boxShadow: 'none', background: 'var(--surface-low)' }}>
              <div className="metricTitle">Foundation school</div>
              <div style={{ marginTop: 8, fontWeight: 900, color: '#166534' }}>Graduated (2019)</div>
            </div>
          </div>

          <div style={{ height: 14 }} />
          <div className="card" style={{ boxShadow: 'none', background: 'var(--surface-low)' }}>
            <div style={{ fontWeight: 900, color: 'var(--text-h)' }}>Senior Cell Leaders</div>
            <div style={{ height: 10 }} />
            {[
              ['Sis. Sarah Jenkins', 'Cell: Grace Fountain • 12 Members', 'Birthday Oct 14th'],
              ['Bro. David Chen', 'Cell: Zion Heights • 18 Members', 'Birthday Nov 22nd'],
            ].map(([name, meta, bday]) => (
              <div key={name} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '12px 0', borderTop: '1px solid var(--border)' }}>
                <div>
                  <div style={{ fontWeight: 900, color: 'var(--text-h)' }}>{name}</div>
                  <div className="muted">{meta}</div>
                </div>
                <div className="muted" style={{ fontWeight: 800 }}>
                  {bday}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gap: 14 }}>
          <div className="heroCard" style={{ borderRadius: 18 }}>
            <div style={{ fontWeight: 900, fontSize: 16 }}>Ministry Excellence</div>
            <div className="muted" style={{ marginTop: 6, color: 'rgba(255,255,255,0.75)' }}>
              Foundation School Completion
            </div>
            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ fontWeight: 900 }}>94%</div>
            </div>
            <div style={{ marginTop: 10 }} className="progressTrack">
              <div className="progressFill" style={{ width: '94%', background: 'rgba(204,167,48,0.95)' }} />
            </div>
            <div style={{ height: 12 }} />
            <div className="muted" style={{ color: 'rgba(255,255,255,0.75)' }}>
              Maintain high standards of spiritual growth by ensuring all Cell Leaders complete the mandatory Foundation School curriculum.
            </div>
          </div>

          <div className="card">
            <div style={{ fontWeight: 900, color: 'var(--text-h)' }}>Cell Leader Focus</div>
            <div style={{ height: 10 }} />
            <div className="metricCard" style={{ boxShadow: 'none', background: 'var(--surface-low)' }}>
              <div style={{ fontWeight: 900, color: 'var(--text-h)' }}>Sis. Michelle Obinna</div>
              <div className="muted" style={{ marginTop: 4, fontWeight: 800 }}>
                RISING STAR CELL
              </div>
              <div style={{ height: 10 }} />
              <div className="muted">+234 812 345 6789</div>
              <div className="muted">February 14th</div>
              <div className="muted">Joined: Aug 2021</div>
            </div>
            <div style={{ height: 12 }} />
            <button className="btn btnPrimary" type="button" style={{ width: '100%', justifyContent: 'center', borderRadius: 16 }}>
              + New Report
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

