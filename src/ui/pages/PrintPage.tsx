export function PrintPage() {
  return (
    <div style={{ paddingTop: 12 }}>
      <div className="pageHeader">
        <div>
          <h1 style={{ fontSize: 34, letterSpacing: '-0.9px' }}>Print</h1>
          <div className="muted" style={{ marginTop: 4 }}>
            Print-ready A4 output will appear here.
          </div>
        </div>
        <div className="toolbar">
          <button className="btn btnPrimary" type="button" onClick={() => window.print()}>
            Print A4
          </button>
        </div>
      </div>

      <div className="card">
        <div className="muted">
          This is the print hub. Next step: render the register tables in A4 layout here (attendance, database, weekly
          report) and keep the Stitch styling for on-screen view.
        </div>
      </div>
    </div>
  )
}

