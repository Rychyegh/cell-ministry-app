export function WeeklyReportsPage() {
  return (
    <div style={{ paddingTop: 12 }}>
      <div className="pageHeader">
        <div>
          <h1 style={{ fontSize: 34, letterSpacing: '-0.9px' }}>Weekly Ministry Report</h1>
          <div className="muted" style={{ marginTop: 4 }}>
            Documenting the harvest and the spiritual growth of the cell.
          </div>
        </div>
        <div className="toolbar">
          <span className="chip" style={{ background: 'rgba(204,167,48,0.18)', color: '#5b4700', borderColor: 'transparent' }}>
            Form submission
          </span>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <div className="field">
            <label>Meeting date</label>
            <input placeholder="mm/dd/yyyy" />
          </div>
          <div className="field">
            <label>Meeting time</label>
            <input placeholder="--:--" />
          </div>
          <div className="field">
            <label>Venue</label>
            <input placeholder="Physical or Virtual" />
          </div>
        </div>

        <div style={{ height: 12 }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: 12 }}>
          <div className="heroCard" style={{ padding: 18, borderRadius: 18 }}>
            <div className="heroKicker">Total Attendance</div>
            <div className="heroQuote" style={{ fontSize: 34, marginTop: 8 }}>
              0
            </div>
          </div>
          <div className="metricCard">
            <div className="metricTitle">Salvation count</div>
            <div className="metricValue">0</div>
          </div>
          <div className="metricCard">
            <div className="metricTitle">Holy Ghost filled</div>
            <div className="metricValue">0</div>
          </div>
        </div>
      </div>

      <div style={{ height: 14 }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 14 }}>
        <div className="card">
          <div className="sideInfoTitle">02 Soulwinning report</div>
          <div style={{ height: 12 }} />
          <div className="metricCard" style={{ boxShadow: 'none' }}>
            <div className="metricTitle">Corporate soulwinning</div>
            <div className="muted" style={{ marginTop: 6 }}>
              Souls won during cell activities
            </div>
            <div className="metricValue" style={{ fontSize: 26 }}>
              0
            </div>
          </div>
          <div style={{ height: 12 }} />
          <div className="metricCard" style={{ boxShadow: 'none' }}>
            <div className="metricTitle">Individual soulwinning</div>
            <div className="muted" style={{ marginTop: 6 }}>
              Souls won by members individually
            </div>
            <div className="metricValue" style={{ fontSize: 26 }}>
              0
            </div>
          </div>
          <div style={{ height: 12 }} />
          <div className="field">
            <label>Key outreaches this week</label>
            <textarea placeholder="Briefly describe key outreach locations and events…" />
          </div>
        </div>

        <div className="heroCard" style={{ borderRadius: 18 }}>
          <div className="heroKicker">03 Prayer chain report</div>
          <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
            <div style={{ fontWeight: 900, fontSize: 14 }}>Member Participation Rate</div>
            <div style={{ fontWeight: 900 }}>85%</div>
          </div>
          <div style={{ marginTop: 10 }} className="progressTrack">
            <div className="progressFill" style={{ width: '85%', background: 'rgba(204,167,48,0.95)' }} />
          </div>
          <div style={{ height: 12 }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="metricCard" style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.14)', color: 'white' }}>
              <div className="metricTitle" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Total hours
              </div>
              <div className="metricValue" style={{ color: 'white' }}>
                168
              </div>
            </div>
            <div className="metricCard" style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.14)', color: 'white' }}>
              <div className="metricTitle" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Testimonies
              </div>
              <div className="metricValue" style={{ color: 'white' }}>
                12
              </div>
            </div>
          </div>
          <div style={{ height: 12 }} />
          <div className="field">
            <label style={{ color: 'rgba(255,255,255,0.85)' }}>Specific prayer focus</label>
            <input placeholder="Key prayer points this week…" style={{ background: 'rgba(255,255,255,0.10)', borderColor: 'rgba(255,255,255,0.14)', color: 'white' }} />
          </div>
          <div style={{ height: 12 }} />
          <button className="btn" type="button" style={{ borderRadius: 14, background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.18)', color: 'white' }}>
            + New Log
          </button>
        </div>
      </div>

      <div style={{ height: 14 }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div className="muted">Save as Draft</div>
        <button className="btn btnPrimary" type="button">
          Submit Final Report →
        </button>
      </div>
    </div>
  )
}

