import { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import './MobileBottomNav.css';

const MobileBottomNav = ({ setShowLogin }) => {
  const { getTotalCartCount, token, setShowSearchBar } = useContext(StoreContext);
  const navigate = useNavigate();
  const location = useLocation();
  const cartCount = getTotalCartCount();

  const handleSearch = () => {
    navigate('/');
    setShowSearchBar(true);
    setTimeout(() => {
      const el = document.getElementById('food-display');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  const handleAccount = () => {
    if (token) {
      navigate('/myorders');
    } else {
      setShowLogin(true);
    }
  };

  return (
    <nav className="mobile-bottom-nav" aria-label="App navigation">
      <button
        type="button"
        className={`mbn-item ${location.pathname === '/' ? 'active' : ''}`}
        onClick={() => {
          navigate('/');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <span className="mbn-icon">🏠</span>
        <span className="mbn-label">Home</span>
      </button>

      <button
        type="button"
        className="mbn-item"
        onClick={handleSearch}
      >
        <span className="mbn-icon">🔍</span>
        <span className="mbn-label">Search</span>
      </button>

      <button
        type="button"
        className={`mbn-item ${location.pathname === '/cart' ? 'active' : ''}`}
        onClick={() => navigate('/cart')}
      >
        <span className="mbn-icon">
          🛒
          {cartCount > 0 && <span className="mbn-badge">{cartCount}</span>}
        </span>
        <span className="mbn-label">Cart</span>
      </button>

      <button
        type="button"
        className={`mbn-item ${location.pathname === '/myorders' ? 'active' : ''}`}
        onClick={() => navigate('/myorders')}
      >
        <span className="mbn-icon">📦</span>
        <span className="mbn-label">Orders</span>
      </button>

      <button
        type="button"
        className="mbn-item"
        onClick={handleAccount}
      >
        <span className="mbn-icon">{token ? '✓' : '👤'}</span>
        <span className="mbn-label">{token ? 'Profile' : 'Sign In'}</span>
      </button>
    </nav>
  );
};

export default MobileBottomNav;
