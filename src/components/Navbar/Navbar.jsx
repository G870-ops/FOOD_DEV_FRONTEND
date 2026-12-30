import { useState, useContext } from 'react';
import { assets } from '../../assets/assets';
import './Navbar.css';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import LocationModal from '../SuperApp/LocationModal';
import DineOutModal from '../SuperApp/DineOutModal';

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const [showLocModal, setShowLocModal] = useState(false);
  const [showDineModal, setShowDineModal] = useState(false);

  const {
    getTotalCartAmount,
    getTotalCartCount,
    token,
    setToken,
    user,
    setUser,
    theme,
    toggleTheme,
    searchQuery,
    setSearchQuery,
    showSearchBar,
    setShowSearchBar,
    showToast,
    location,
    pureVegMode,
    setPureVegMode,
    isGoldMember
  } = useContext(StoreContext);

  const totalCart = typeof getTotalCartAmount === 'function' ? getTotalCartAmount() : 0;
  const totalCount = typeof getTotalCartCount === 'function' ? getTotalCartCount() : 0;
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    showToast("Logged out successfully", "info");
    navigate("/");
  };

  const handleSearchToggle = () => {
    setShowSearchBar((prev) => !prev);
    if (!showSearchBar) {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById("food-display");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }
  };

  return (
    <div className='navbar-wrapper'>
      {showLocModal && <LocationModal onClose={() => setShowLocModal(false)} />}
      {showDineModal && <DineOutModal onClose={() => setShowDineModal(false)} />}
      <div className='navbar'>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <Link to='/'><img src={assets.logo} alt="Logo" className='logo' /></Link>
          <button
            type="button"
            onClick={() => setShowLocModal(true)}
            title="Change delivery location"
            style={{
              padding: '6px 12px',
              borderRadius: '20px',
              border: '1px solid rgba(148,163,184,0.35)',
              background: 'rgba(255,255,255,0.1)',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              cursor: 'pointer'
            }}
          >
            📍 <strong>{location?.label}</strong> <span>• ⚡ {location?.eta}</span>
          </button>
        </div>

        <ul className='navbar-menu'>
          <li onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>
            <Link to='/'>Home</Link>
          </li>
          <li onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>
            <a href='#explore-menu'>Menu</a>
          </li>
          <li onClick={() => setShowDineModal(true)} style={{ cursor: 'pointer' }}>
            <span>{isGoldMember ? '👑 Gold & Dine-Out' : '🍽️ Dine-Out'}</span>
          </li>
          <li onClick={() => setMenu("contact-us")} className={menu === "contact-us" ? "active" : ""}>
            <a href='#footer'>Contact Us</a>
          </li>
        </ul>

        <div className='navbar-right'>
          {/* Zomato Master Pure Veg Mode Toggle */}
          <button
            type="button"
            onClick={() => {
              setPureVegMode(!pureVegMode);
              showToast(!pureVegMode ? "Pure Veg Mode ON 🌿" : "All Dishes Mode ON", "info");
            }}
            style={{
              padding: '6px 11px',
              borderRadius: '20px',
              border: pureVegMode ? '1px solid #22c55e' : '1px solid rgba(148,163,184,0.35)',
              background: pureVegMode ? 'rgba(34,197,94,0.18)' : 'transparent',
              color: pureVegMode ? '#22c55e' : 'inherit',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
            title="Zomato Pure Veg Mode"
          >
            🌿 {pureVegMode ? 'Veg Only' : 'Veg Mode'}
          </button>
          {/* Cyber-Neon Theme Toggle Switch */}
          <div
            className="theme-toggle-icon"
            onClick={toggleTheme}
            title="Toggle Cyber-Neon Mode"
            style={{ cursor: 'pointer', fontSize: '20px' }}
          >
            {theme === 'light' ? '🌙' : '⚡'}
          </div>

          <img
            src={assets.search_icon}
            alt="Search"
            onClick={handleSearchToggle}
            style={{ cursor: 'pointer' }}
            title="Search dishes"
          />

          <div className="navbar-search-icon">
            <Link to='/cart'><img src={assets.basket_icon} alt="Cart" /></Link>
            {totalCart > 0 && (
              <div className="dot" title={`${totalCount} items`}>
                <span className="cart-count-badge">{totalCount}</span>
              </div>
            )}
          </div>

          {!token ? (
            <button onClick={() => setShowLogin(true)}>sign in</button>
          ) : (
            <div className='navbar-profile'>
              <img src={assets.profile_icon} alt="Profile" />
              <ul className="nav-profile-dropdown">
                {user?.name && (
                  <>
                    <li style={{ cursor: 'default', fontWeight: 600 }}>
                      <p>Hi, {user.name.split(' ')[0]}</p>
                    </li>
                    <hr />
                  </>
                )}
                <li onClick={() => navigate('/myorders')}>
                  <img src={assets.bag_icon} alt="" /><p>Orders</p>
                </li>
                <hr />
                <li onClick={logout}>
                  <img src={assets.logout_icon} alt="" /><p>Logout</p>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {showSearchBar && (
        <div className="navbar-floating-search">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dishes, ingredients, or categories..."
            autoFocus
          />
          {searchQuery && (
            <button type="button" onClick={() => setSearchQuery("")}>Clear</button>
          )}
        </div>
      )}
    </div>
  );
};

export default Navbar;
