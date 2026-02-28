import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';


function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p className="footer-text">© 2026 Jabez F. Crafted with precision and care.</p>
          <div className="footer-links">
            <button onClick={scrollToTop} className="footer-link">
              Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
