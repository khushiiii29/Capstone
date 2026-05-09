import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleDarkMode } from '../store/playersSlice';
import { useEffect, useState } from 'react';

const Navbar = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const darkMode = useSelector((state) => state.players?.darkMode || false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  const toggleMenu = () => setIsMenuOpen(prev => !prev);

  const navLinks = [
    { to: '/', label: 'Dashboard' },
    { to: '/players', label: 'Players' },
    { to: '/teams', label: 'Teams' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <span>IPL Stats</span>
          </Link>

          {/* Links */}
          <div className={`navbar-links ${isMenuOpen ? 'menu-open' : ''}`}>
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={isActive(to) ? 'nav-link active' : 'nav-link'}
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Actions */}
        <div className="navbar-right">
          {/* Mobile Toggle */}
          <button
            className="mobile-menu-toggle"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => dispatch(toggleDarkMode())}
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun /> : <Moon />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

