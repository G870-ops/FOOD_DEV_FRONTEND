import { useContext, useState } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom';
import { food_list as staticFoodList } from '../../assets/assets';

const Cart = () => {
  const {
    cartItems,
    food_list,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    promoCode,
    discount,
    freeDelivery,
    applyPromoCode,
    clearPromoCode,
    customizations,
    getPortionExtra,
    isGoldMember,
    toggleGoldMember,
    deliveryTip,
    setDeliveryTip,
    showToast
  } = useContext(StoreContext);

  const [promoInput, setPromoInput] = useState(promoCode || "");
  const navigate = useNavigate();

  const getFoodImage = (item) => {
    const imgName = item.image || '';
    if (
      imgName.startsWith('http://') ||
      imgName.startsWith('https://') ||
      imgName.startsWith('data:') ||
      imgName.startsWith('blob:') ||
      imgName.startsWith('/')
    ) return imgName;
    const match = imgName.match(/food_(\d+)/i);
    if (match) {
      const idx = parseInt(match[1], 10);
      if (idx >= 1 && idx <= staticFoodList.length) return staticFoodList[idx - 1].image;
    }
    const norm = (s) => s.trim().replace(/\s+/g, ' ').toLowerCase();
    const found = staticFoodList.find((s) => norm(s.name) === norm(item.name));
    return found ? found.image : `${url}/images/${imgName}`;
  };

  const subtotal = typeof getTotalCartAmount === 'function' ? getTotalCartAmount() : 0;
  const goldDiscount = isGoldMember ? Number((subtotal * 0.1).toFixed(2)) : 0;
  const unlockedFreeDel = subtotal === 0 || freeDelivery || isGoldMember || subtotal >= 25;
  const deliveryFee = unlockedFreeDel ? 0 : 2;
  const USD_TO_INR = 95.08;
  const totalUSD = subtotal === 0 ? 0 : Math.max(0, subtotal - discount - goldDiscount + deliveryFee + deliveryTip);
  const totalINR = totalUSD * USD_TO_INR;
  const progressPct = Math.min(100, Math.round((subtotal / 25) * 100));

  const handleShareCart = () => {
    const lines = food_list
      .filter((i) => cartItems[i._id] > 0)
      .map((i) => `${i.name} x${cartItems[i._id]}`);
    const text = `Group Food Order:\n${lines.join('\n')}\nTotal: $${totalUSD.toFixed(2)}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      showToast("Group cart summary copied to clipboard! 📋", "success");
    }
  };

  const handlePromoSubmit = () => {
    applyPromoCode(promoInput);
  };

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list && food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            const extra = getPortionExtra ? getPortionExtra(item._id) : 0;
            const unitPrice = item.price + extra;
            const custom = customizations?.[item._id];
            return (
              <div key={item._id || index}>
                <div className='cart-items-title cart-items-item'>
                  <img src={getFoodImage(item)} alt={item.name} />
                  <div>
                    <p>{item.name}</p>
                    {custom && (
                      <small style={{ color: '#94a3b8', fontSize: '11px' }}>
                        {custom.portion || 'Regular'} • {custom.spice || 'Medium'}
                        {custom.note ? ` • "${custom.note}"` : ''}
                      </small>
                    )}
                  </div>
                  <p>${unitPrice}</p>
                  <div className="cart-qty-controls">
                    <button type="button" onClick={() => removeFromCart(item._id)}>−</button>
                    <span>{cartItems[item._id]}</span>
                    <button type="button" onClick={() => addToCart(item._id)}>+</button>
                  </div>
                  <p>${(unitPrice * cartItems[item._id]).toFixed(2)}</p>
                  <p onClick={() => removeFromCart(item._id)} className='cross'>x</p>
                </div>
                <hr />
              </div>
            )
          }
          return null;
        })}
      </div>

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>

          {/* Blinkit Free Delivery Progress Bar */}
          <div style={{ margin: '10px 0', padding: '10px 12px', borderRadius: '10px', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)' }}>
            <div style={{ fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
              {unlockedFreeDel && subtotal > 0
                ? '⚡ FREE Express Delivery Unlocked!'
                : `Add $${Math.max(0, 25 - subtotal).toFixed(2)} more for FREE Express Delivery`}
            </div>
            <div style={{ height: '6px', borderRadius: '6px', background: 'rgba(148,163,184,0.25)', overflow: 'hidden' }}>
              <div style={{ width: `${unlockedFreeDel ? 100 : progressPct}%`, height: '100%', background: '#22c55e', transition: 'width 0.3s ease' }} />
            </div>
          </div>

          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${subtotal.toFixed(2)} <span className="inr-subtext">(₹{(subtotal * USD_TO_INR).toFixed(2)})</span></p>
            </div>
            <hr />
            {discount > 0 && (
              <>
                <div className="cart-total-details" style={{ color: '#22c55e' }}>
                  <p>Promo Discount ({promoCode})</p>
                  <p>-${discount.toFixed(2)}</p>
                </div>
                <hr />
              </>
            )}
            {goldDiscount > 0 && (
              <>
                <div className="cart-total-details" style={{ color: '#eab308' }}>
                  <p>👑 Gold / One Extra 10%</p>
                  <p>-${goldDiscount.toFixed(2)}</p>
                </div>
                <hr />
              </>
            )}
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>{unlockedFreeDel && subtotal > 0 ? <span style={{ color: '#22c55e' }}>FREE</span> : `$${deliveryFee}`}</p>
            </div>
            <hr />
            {deliveryTip > 0 && (
              <>
                <div className="cart-total-details">
                  <p>Delivery Partner Tip</p>
                  <p>${deliveryTip.toFixed(2)}</p>
                </div>
                <hr />
              </>
            )}
            <div className="cart-total-details">
              <b>Total</b>
              <b>${totalUSD.toFixed(2)} <span className="inr-subtext">(₹{totalINR.toFixed(2)})</span></b>
            </div>
          </div>

          {/* Swiggy Delivery Partner Tipping */}
          <div style={{ marginTop: '12px' }}>
            <p style={{ fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>🙏 Tip your delivery partner (100% goes to them)</p>
            <div style={{ display: 'flex', gap: '8px' }}>
              {[0, 1, 2, 5].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setDeliveryTip(amt)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '16px',
                    border: deliveryTip === amt ? '1px solid tomato' : '1px solid rgba(148,163,184,0.35)',
                    background: deliveryTip === amt ? 'rgba(255,99,71,0.18)' : 'transparent',
                    color: 'inherit',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  {amt === 0 ? 'No Tip' : `$${amt}`}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '16px', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                if (subtotal <= 0) {
                  showToast("Your cart is empty! Add delicious dishes before checkout.", "error");
                  return;
                }
                navigate('/order');
              }}
              style={{ flex: 1 }}
            >
              PROCEED TO CHECKOUT
            </button>
            {subtotal > 0 && (
              <button
                type="button"
                onClick={handleShareCart}
                style={{ background: '#334155', color: '#fff', padding: '12px 16px' }}
              >
                📤 Share Group Cart
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={toggleGoldMember}
            style={{
              marginTop: '10px',
              width: '100%',
              background: isGoldMember ? 'rgba(250,204,21,0.15)' : 'rgba(250,204,21,0.9)',
              color: isGoldMember ? '#facc15' : '#0f172a',
              border: '1px solid #facc15'
            }}
          >
            {isGoldMember ? '👑 Gold / One Pass Active (Free Delivery + 10% Off)' : '👑 Activate Gold / One Pass (Free Delivery + 10% Off)'}
          </button>
        </div>

        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, enter it here</p>
            <div className="cart-promocode-input">
              <input
                type="text"
                placeholder='promo code (TOMATO20, WELCOME10, FREEDEL)'
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
              />
              {promoCode ? (
                <button type="button" onClick={() => { clearPromoCode(); setPromoInput(""); }}>Clear</button>
              ) : (
                <button type="button" onClick={handlePromoSubmit}>Submit</button>
              )}
            </div>
            <p style={{ fontSize: '12px', marginTop: '8px', color: '#94a3b8' }}>
              Available codes: <b>FIRST50</b> (50% off), <b>FLASH15</b> (15% off + Free Delivery), <b>WELCOME10</b> ($10 off), <b>FREEDEL</b> (Free delivery)
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart;
