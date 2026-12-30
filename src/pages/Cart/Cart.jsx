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
    getPortionExtra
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
  const deliveryFee = subtotal === 0 || freeDelivery ? 0 : 2;
  const USD_TO_INR = 95.08;
  const totalUSD = subtotal === 0 ? 0 : Math.max(0, subtotal - discount + deliveryFee);
  const totalINR = totalUSD * USD_TO_INR;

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
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>{freeDelivery && subtotal > 0 ? <span style={{ color: '#22c55e' }}>FREE</span> : `$${deliveryFee}`}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>${totalUSD.toFixed(2)} <span className="inr-subtext">(₹{totalINR.toFixed(2)})</span></b>
            </div>
          </div>
          <button onClick={() => navigate('/order')}>PROCEED TO CHECKOUT</button>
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
              Available codes: <b>TOMATO20</b> (20% off), <b>WELCOME10</b> ($10 off), <b>FREEDEL</b> (Free delivery)
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart;
