
import { NavLink } from 'react-router-dom'
import { Search } from 'lucide-react'

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        CINE<span>SCOPE</span>.
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/explore">
          Explore
        </NavLink>

        <NavLink to="/watchlist">
          Watchlist
        </NavLink>

        <NavLink to="/about">
          About
        </NavLink>
      </div>

      <NavLink to="/explore" className="search-button">
        <Search size={18} />
        <span>Search movies</span>
      </NavLink>
    </nav>
  )
}

export default Navbar
