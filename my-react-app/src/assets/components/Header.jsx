
import { Link } from 'react-router-dom';
import Icon from './Icon';

function Header({ isDark, onToggleTheme }) {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Phonex College home">
        <span className="brand-mark"><Icon name="graduation" size={24} /></span>
        <span className="brand-copy">
          <strong>Phonex College</strong>
          <span>Learning, connected</span>
        </span>
      </Link>
      <span className="header-tagline">Student &amp; learning management</span>
      <button
        className="theme-toggle"
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      >
        <Icon name={isDark ? 'sun' : 'moon'} size={18} />
        {isDark ? 'Light mode' : 'Dark mode'}
      </button>
    </header>
  );
}

export default Header;