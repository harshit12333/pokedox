import { NavLink, Outlet, Link } from 'react-router-dom';

function PokeballMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" fill="#f3eadb" stroke="#1a1612" strokeWidth="3" />
      <path d="M3 32a29 29 0 0 1 58 0Z" fill="#c8331c" />
      <rect x="3" y="29" width="58" height="6" fill="#1a1612" />
      <circle cx="32" cy="32" r="8" fill="#f3eadb" stroke="#1a1612" strokeWidth="3" />
      <circle cx="32" cy="32" r="2.5" fill="#1a1612" />
    </svg>
  );
}

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link to="/" className="brand" aria-label="Home">
          <PokeballMark />
          <div className="brand-text">
            <h1>Pokédex</h1>
            <div className="tag">Field Guide · Vol. 1</div>
          </div>
        </Link>

        <nav className="nav" aria-label="Primary">
          <NavLink to="/" end>Pokédex</NavLink>
          <NavLink to="/types">Types</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <span>Data · PokéAPI v2</span>
        <span>Built with React + Vite</span>
      </footer>
    </div>
  );
}
