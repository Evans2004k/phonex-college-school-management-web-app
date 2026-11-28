import { Link } from 'react-router-dom';

const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <strong>Phonex College</strong>
          <p>A welcoming place to learn, grow and shape a brighter future together.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/">Home</Link>
          <Link to="/student">Students</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
      <p className="footer-bottom">&copy; {currentYear} Phonex College. All rights reserved.</p>
    </footer>
  );
}

export default Footer;