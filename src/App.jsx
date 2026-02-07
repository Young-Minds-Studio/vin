const dockApps = [
  { name: "Files", icon: "📁" },
  { name: "Browser", icon: "🌐" },
  { name: "Notes", icon: "📝" },
  { name: "Spark", icon: "✨" },
  { name: "Clock", icon: "🕒" },
  { name: "Music", icon: "🎵" },
  { name: "Cloud", icon: "☁️" },
  { name: "Games", icon: "🎮" },
  { name: "Settings", icon: "⚙️" },
  { name: "Apps", icon: "◻️" }
];

const appGrid = [
  { name: "Files", icon: "📁" },
  { name: "Browser", icon: "🌍" },
  { name: "Settings", icon: "⚙️" },
  { name: "Notes", icon: "🗒️" },
  { name: "Terminal", icon: "⌘" },
  { name: "App Store", icon: "🛍️" },
  { name: "AI Hub", icon: "🌀" },
  { name: "Calculator", icon: "🧮" },
  { name: "Calendar", icon: "📆" },
  { name: "Clock", icon: "🕘" },
  { name: "Music", icon: "🎵" },
  { name: "Photos", icon: "🖼️" },
  { name: "Weather", icon: "☁️" },
  { name: "Docs", icon: "📄" },
  { name: "Video", icon: "▶️" }
];

const toggles = [
  { label: "Wi‑Fi", icon: "📶", active: true },
  { label: "Bluetooth", icon: "🫧", active: false },
  { label: "Dark", icon: "🌙", active: false },
  { label: "DND", icon: "🔕", active: false }
];

export default function App() {
  return (
    <div className="os">
      <header className="top-pill">Sat, Feb 7 • 3:31 PM</header>

      <main className="desktop">
        <section className="lock-card">
          <p className="lock-time">3:30 PM</p>
          <p className="lock-date">Saturday, February 7</p>
          <div className="avatar-ring">
            <div className="avatar">S</div>
          </div>
          <p className="hello">Hello Shubhi</p>
          <p className="name">Shubhi</p>
          <div className="password-row">
            <span>Enter password</span>
            <span className="lock-icon">🔒</span>
          </div>
          <button className="unlock">Unlock</button>
          <p className="hint">Enter your password to unlock</p>
        </section>

        <section className="control-center">
          <div className="cc-header">
            <div>
              <p className="cc-title">CONTROL CENTER</p>
              <p className="cc-date">Sat, Feb 7 • 3:31 PM</p>
            </div>
            <div className="cc-status">
              <span className="badge">2</span>
              <span>100%</span>
            </div>
          </div>
          <div className="cc-toggles">
            {toggles.map((toggle) => (
              <div
                key={toggle.label}
                className={`toggle ${toggle.active ? "active" : ""}`}
              >
                <div className="toggle-icon">{toggle.icon}</div>
                <span>{toggle.label}</span>
              </div>
            ))}
          </div>
          <div className="slider">
            <div className="slider-label">
              <span>🔊</span>
              <span>Volume</span>
            </div>
            <div className="slider-bar">
              <span className="slider-fill" style={{ width: "78%" }} />
            </div>
          </div>
          <div className="slider">
            <div className="slider-label">
              <span>☀️</span>
              <span>Brightness</span>
            </div>
            <div className="slider-bar">
              <span className="slider-fill" style={{ width: "62%" }} />
            </div>
          </div>
          <button className="cc-settings">All Settings</button>
        </section>

        <section className="app-grid">
          <div className="search">Search apps...</div>
          <div className="grid">
            {appGrid.map((app) => (
              <div key={app.name} className="app">
                <div className="app-icon">{app.icon}</div>
                <span>{app.name}</span>
              </div>
            ))}
          </div>
        </section>

        <nav className="dock">
          {dockApps.map((app) => (
            <div key={app.name} className="dock-item">
              <span className="dock-icon">{app.icon}</span>
            </div>
          ))}
        </nav>
      </main>
    </div>
  );
}
