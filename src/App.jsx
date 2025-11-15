import { NavLink, Outlet } from 'react-router-dom'

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-surface-border bg-background-soft">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <NavLink to="/" className="font-semibold tracking-tight text-foreground hover:text-primary transition-colors">My Portfolio</NavLink>
          <div className="flex items-center gap-6 text-sm">
            <NavLink to="/projects" className={({ isActive }) => `hover:text-primary transition-colors ${isActive ? 'text-primary' : 'text-foreground-muted'}`}>Projects</NavLink>
            <NavLink to="/about" className={({ isActive }) => `hover:text-primary transition-colors ${isActive ? 'text-primary' : 'text-foreground-muted'}`}>About</NavLink>
            <NavLink to="/contact" className={({ isActive }) => `hover:text-primary transition-colors ${isActive ? 'text-primary' : 'text-foreground-muted'}`}>Contact</NavLink>
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16">
        <Outlet />
      </main>

      <footer className="mt-16 border-t border-surface-border bg-background-soft">
        <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-foreground-muted">
          © {new Date().getFullYear()} My Portfolio. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
