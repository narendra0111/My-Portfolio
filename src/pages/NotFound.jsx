import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container" style={{ padding: "100px 20px", textAlign: "center" }}>
      <div className="card" style={{ maxWidth: 500, margin: "0 auto", padding: "40px 20px" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: 12, color: "var(--accent)" }}>404 — Not Found</h2>
        <p className="lead" style={{ color: "var(--muted)", marginBottom: 24 }}>
          The page you requested does not exist.
        </p>
        <Link
          to="/"
          className="btn"
          style={{
            display: "inline-block",
            textDecoration: "none",
            padding: "10px 24px",
            borderRadius: "8px",
          }}
        >
          Return to Portfolio
        </Link>
      </div>
    </section>
  )
}
