function App() {
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">N</div>
          <span>nova</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>
        <nav className="navigation" aria-label="Main navigation">
          <a className="nav-item active" href="#dashboard">
            <span className="nav-icon">⌂</span>
            Dashboard
          </a>
          <a className="nav-item" href="#tasks">
            <span className="nav-icon">✓</span>
            Tasks
          </a>
          <a className="nav-item" href="#notes">
            <span className="nav-icon">▤</span>
            Notes
          </a>
          <a className="nav-item" href="#calendar">
            <span className="nav-icon">▦</span>
            Calendar
          </a>
          <a className="nav-item" href="#focus">
            <span className="nav-icon">◷</span>
            Focus
          </a>
        </nav>

        <div className="sidebar-bottom">
          <span className="status-dot" />
          <span>Workspace ready</span>
        </div>
      </aside>

      <section className="main-panel" id="dashboard">
        <header className="topbar">
          <span className="breadcrumb">Workspace / Dashboard</span>
          <div className="profile-avatar" aria-label="Profile">N</div>
        </header>

        <div className="dashboard-content">
          <div className="welcome-row">
            <div>
              <p className="eyebrow">YOUR WORKSPACE</p>
              <h1>Good to see you.</h1>
              <p className="subtitle">
                A little progress each day adds up to big results.
              </p>
            </div>
            <div className="date-chip">
              <span className="date-chip-dot" />
              Your space, your pace
            </div>
          </div>

          <div className="section-heading">
            <div>
              <h2>Overview</h2>
              <p>Here is a snapshot of your productivity.</p>
            </div>
          </div>

          <div className="overview-grid">
            <article className="stat-card">
              <div className="stat-top">
                <span className="stat-label">Tasks completed</span>
                <span className="stat-icon purple">✓</span>
              </div>
              <div className="stat-value">0 <span>/ 0</span></div>
              <p className="stat-footnote">Your completed tasks will appear here.</p>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span className="stat-label">Focus time</span>
                <span className="stat-icon blue">◷</span>
              </div>
              <div className="stat-value">0 <span>min</span></div>
              <p className="stat-footnote">Time spent in focus sessions.</p>
            </article>

            <article className="stat-card">
              <div className="stat-top">
                <span className="stat-label">Active projects</span>
                <span className="stat-icon green">◇</span>
              </div>
              <div className="stat-value">0</div>
              <p className="stat-footnote">Your projects in one place.</p>
            </article>
          </div>

          <div className="lower-grid">
            <article className="content-card">
              <div className="card-heading">
                <div>
                  <h2>Today's tasks</h2>
                  <p>Your priorities for the day.</p>
                </div>
                <span className="quiet-tag">Coming soon</span>
              </div>
              <div className="empty-state">
                <div className="empty-icon">✓</div>
                <strong>Your task list starts here</strong>
                <span>We'll build task creation together in a future milestone.</span>
              </div>
            </article>

            <article className="content-card focus-card">
              <div className="card-heading">
                <div>
                  <h2>Focus session</h2>
                  <p>Make room for deep work.</p>
                </div>
                <span className="quiet-tag">Coming soon</span>
              </div>
              <div className="focus-preview">
                <div className="focus-ring">
                  <span>25:00</span>
                  <small>MINUTES</small>
                </div>
                <p>Your focus timer will live here.</p>
              </div>
            </article>
          </div>

          <footer className="app-footer">
            Nova Productivity <span>•</span> Early development
            {window.nova?.platform ? <span className="platform-label">• {window.nova.platform}</span> : null}
          </footer>
        </div>
      </section>
    </main>
  );
}

export default App;
