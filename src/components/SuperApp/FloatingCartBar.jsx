import { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import { useNavigate, useLocation } from 'react-router-dom';
import './SuperApp.css';

const FloatingCartBar = () => {
  const { getTotalCartCount, getTotalCartAmount, isGoldMember, freeDelivery } = useContext(StoreContext);
  const navigate = useNavigate();
  const route = useLocation();

  const count = getTotalCartCount();
  const subtotal = getTotalCartAmount();

  if (count === 0 || route.pathname === '/cart' || route.pathname === '/order') {
    return null;
  }

  const freeThreshold = 25;
  const remaining = Math.max(0, freeThreshold - subtotal);
  const unlockedFree = isGoldMember || freeDelivery || remaining === 0;

  return (
    <div className="floating-cart-bar" onClick={() => navigate('/cart')}>
      <div className="fcb-left">
        <span className="fcb-count">{count} {count === 1 ? 'Item' : 'Items'} | ${subtotal.toFixed(2)}</span>
        <span className="fcb-sub">
          {unlockedFree
            ? '⚡ FREE Express Delivery Unlocked!'
            : `Add $${remaining.toFixed(2)} more for FREE Delivery`}
        </span>
      </div>
      <div className="fcb-right">
        <span>View Cart →</span>
      </div>
    </div>
  );
};

export default FloatingCartBar;
