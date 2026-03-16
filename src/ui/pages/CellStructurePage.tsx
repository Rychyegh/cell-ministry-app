export function CellStructurePage() {
  return (
    <div style={{ paddingTop: 12 }}>
      <div className="pageHeader">
        <div>
          <h1 style={{ fontSize: 34, letterSpacing: '-0.9px' }}>Cell Structure</h1>
          <div className="muted" style={{ marginTop: 4 }}>
            Cell data & executives (Stitch-style layout).
          </div>
        </div>
        <div className="toolbar">
          <button className="btn btnPrimary" type="button">
            Save changes
          </button>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
          {[
            ['Cell name', 'Royal Grace Cell'],
            ['Date of inception', 'Oct 01, 2023'],
            ['Cell location / venue', 'Airport City, Accra'],
            ['Membership strength', '112'],
          ].map(([label, placeholder]) => (
            <div key={label} className="field">
              <label>{label}</label>
              <input placeholder={placeholder} />
            </div>
          ))}
        </div>

        <div style={{ height: 14 }} />
        <div className="card tableCard" style={{ boxShadow: 'none' }}>
          <div className="tableHeader">
            <div className="tableHeaderTitle">Executives</div>
            <div className="muted">Fill role holders like the PDF register.</div>
          </div>
          <table className="miniTable">
            <thead>
              <tr>
                <th style={{ width: 70 }}>No.</th>
                <th>Role</th>
                <th>Name</th>
                <th style={{ width: 180 }}>Contact</th>
                <th style={{ width: 220 }}>Email</th>
              </tr>
            </thead>
            <tbody>
              {[
                'Assistant Cell Leader',
                'Cell Secretary',
                'Finance Secretary',
                'Prayer Coordinator',
                'Soulwinning Coordinator',
              ].map((role, idx) => (
                <tr key={role}>
                  <td>{idx + 1}</td>
                  <td style={{ fontWeight: 900, color: 'var(--text-h)' }}>{role}</td>
                  <td>
                    <input placeholder="Name of executive" />
                  </td>
                  <td>
                    <input placeholder="Contact" />
                  </td>
                  <td>
                    <input placeholder="E-mail" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

