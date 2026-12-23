import '../assets/style/style.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="navbar">

            <Link to="/" className="logo" onClick={closeMenu}>
                <span>☕</span> BREW BLISS
            </Link>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
            >
                {menuOpen ? '✕' : '☰'}
            </button>

            <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>

                <li><Link to="/" onClick={closeMenu}>Home</Link></li>
                <li><Link to="/menu" onClick={closeMenu}>Menu</Link></li>
                <li><Link to="/about" onClick={closeMenu}>About</Link></li>
                <li><Link to="/gallery" onClick={closeMenu}>Gallery</Link></li>
                <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>

            </ul>

        </nav>
    );
}

export default Navbar;