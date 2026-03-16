export function PlaceholderPage({ title }: { title: string }) {
  return (
    <div style={{ paddingTop: 12 }}>
      <div className="pageHeader">
        <h1>{title}</h1>
      </div>
      <div className="card">
        <div className="muted">This page will be rebuilt to match the Stitch design.</div>
      </div>
    </div>
  )
}

