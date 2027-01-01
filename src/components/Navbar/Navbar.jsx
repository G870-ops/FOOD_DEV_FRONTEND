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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
        <div className="navbar-left-group">
          <Link to='/' className='quickbite-logo'>
            <img src='/favicon.svg' alt='QuickBite' style={{ width: '32px', height: '32px', borderRadius: '8px' }} />
            <span>Quick<span>Bite.</span></span>
          </Link>
          <button
            type="button"
            className="navbar-loc-btn"
            onClick={() => setShowLocModal(true)}
            title="Change delivery location"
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
            className={`navbar-veg-btn ${pureVegMode ? 'active' : ''}`}
            onClick={() => {
              setPureVegMode(!pureVegMode);
              showToast(!pureVegMode ? "Pure Veg Mode ON 🌿" : "All Dishes Mode ON", "info");
            }}
            title="Pure Veg Mode"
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
          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            title="Menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Menu Bar */}
      {mobileMenuOpen && (
        <ul className="mobile-navbar-drawer">
          <li
            onClick={() => { setMenu("home"); setMobileMenuOpen(false); }}
            className={menu === "home" ? "active" : ""}
          >
            <Link to='/'>🏠 Home</Link>
          </li>
          <li
            onClick={() => { setMenu("menu"); setMobileMenuOpen(false); }}
            className={menu === "menu" ? "active" : ""}
          >
            <a href='#explore-menu'>🍴 Menu</a>
          </li>
          <li
            onClick={() => { setShowDineModal(true); setMobileMenuOpen(false); }}
          >
            <span>{isGoldMember ? '👑 Gold & Dine-Out' : '🍽️ Gold & Dine-Out'}</span>
          </li>
          <li
            onClick={() => { setMenu("contact-us"); setMobileMenuOpen(false); }}
            className={menu === "contact-us" ? "active" : ""}
          >
            <a href='#footer'>📞 Contact Us</a>
          </li>
        </ul>
      )}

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
