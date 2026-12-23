import '../assets/style/style.css';
import React
  from 'react';
import { Link } from 'react-router-dom';

function Footer() {

    return (
        <footer>

            <div className="footer-container">

                <div>
                    <h2>☕ BREW BLISS</h2>
                    <p>Fresh coffee, happy moments.</p>
                </div>

                <div>
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/menu">Menu</Link>
                    <Link to="/about">About</Link>
                    <Link to="/gallery">Gallery</Link>
                </div>

                <div>
                    <h3>Contact Details</h3>
                    <p>Phone: +91 7810074430</p>
                    <p>Email: brewbliss@gmail.com</p>
                    <p>Bengaluru, India</p>
                </div>

            </div>

            <p className="copyright">
                © 2026 Brew Bliss. All Rights Reserved.
            </p>

        </footer>
    );
}

export default Footer;