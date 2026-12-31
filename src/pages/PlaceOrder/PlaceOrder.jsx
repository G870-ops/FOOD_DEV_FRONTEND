import { useContext, useState } from 'react';
import { StoreContext } from '../../context/StoreContext';
import './PlaceOrder.css';
import axios from 'axios';
import { Navigate, useNavigate } from 'react-router-dom';

const PlaceOrder = () => {
  const {
    getTotalCartAmount,
    token,
    food_list,
    cartItems,
    setCartItems,
    url,
    promoCode,
    discount,
    freeDelivery,
    clearPromoCode,
    showToast,
    isGoldMember,
    deliveryTip,
    deliverySlot,
    setDeliverySlot,
    deliveryInstructions,
    setDeliveryInstructions,
    getPortionExtra
  } = useContext(StoreContext);

  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [submitting, setSubmitting] = useState(false);

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const totalCartAmount = typeof getTotalCartAmount === 'function' ? getTotalCartAmount() : 0;
  const goldDiscount = isGoldMember ? Number((totalCartAmount * 0.1).toFixed(2)) : 0;
  const unlockedFreeDel = totalCartAmount === 0 || freeDelivery || isGoldMember || totalCartAmount >= 25;
  const deliveryFee = unlockedFreeDel ? 0 : 2;
  const USD_TO_INR = 95.08;
  const totalUSD = totalCartAmount === 0 ? 0 : Math.max(0, totalCartAmount - discount - goldDiscount + deliveryFee + deliveryTip);
  const totalINR = totalUSD * USD_TO_INR;

  const placeOrder = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    let orderItems = [];

    food_list.forEach((item) => {
      if (cartItems[item._id] > 0) {
        const extra = getPortionExtra ? getPortionExtra(item._id) : 0;
        let itemInfo = { ...item, price: item.price + extra, quantity: cartItems[item._id] };
        orderItems.push(itemInfo);
      }
    });

    let orderData = {
      address: data,
      items: orderItems,
      amount: Number(totalUSD.toFixed(2)),
      promoCode,
      discount: Number((discount + goldDiscount).toFixed(2)),
      deliveryTip,
      deliverySlot,
      deliveryInstructions
    };

    try {
      if (paymentMethod === "COD") {
        const response = await axios.post(`${url}/api/order/place-cod`, orderData, { headers: { token } });
        if (response.data.success) {
          setCartItems({});
          clearPromoCode();
          showToast("Order placed via Cash on Delivery! 🎉", "success");
          navigate("/myorders");
        } else {
          showToast(response.data.message || "Error placing COD order", "error");
        }
      } else {
        const response = await axios.post(`${url}/api/order/place`, orderData, { headers: { token } });
        if (response.data.success && response.data.session_url) {
          const { session_url } = response.data;
          clearPromoCode();
          window.location.replace(session_url);
        } else {
          showToast(response.data.message || "Stripe payment unavailable. Try Cash on Delivery (COD).", "error");
        }
      }
    } catch (error) {
      console.error("Payment error:", error);
      showToast(error.response?.data?.message || "Payment failed. Please try Cash on Delivery (COD).", "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (!token || totalCartAmount === 0) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <form onSubmit={placeOrder} className='place-order'>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder='First name' />
          <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last name' />
        </div>
        <input required name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email address' />
        <input required name='street' onChange={onChangeHandler} value={data.street} type="text" placeholder='Street' />
        <div className="multi-fields">
          <input required name='city' onChange={onChangeHandler} value={data.city} type="text" placeholder='City' />
          <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='State' />
        </div>
        <div className="multi-fields">
          <input required name='zipcode' onChange={onChangeHandler} value={data.zipcode} type="text" placeholder='Zip code' />
          <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Country' />
        </div>
        <input required name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder='Phone' />

        {/* Zomato / Swiggy Delivery Slot Scheduler & Instructions */}
        <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <label style={{ fontSize: '13px', fontWeight: 600 }}>🕒 Schedule Delivery Slot</label>
          <select
            value={deliverySlot}
            onChange={(e) => setDeliverySlot(e.target.value)}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          >
            <option value="Instant (10-25 mins)">⚡ Instant Express (10-25 mins)</option>
            <option value="Today 8:00 PM - 8:30 PM">Today 8:00 PM - 8:30 PM</option>
            <option value="Today 9:00 PM - 9:30 PM">Today 9:00 PM - 9:30 PM</option>
            <option value="Tomorrow 1:00 PM - 1:30 PM">Tomorrow 1:00 PM - 1:30 PM</option>
          </select>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '13px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={deliveryInstructions.noContact}
                onChange={(e) => setDeliveryInstructions({ ...deliveryInstructions, noContact: e.target.checked })}
              />
              <span>📦 No-Contact Delivery</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={deliveryInstructions.noBell}
                onChange={(e) => setDeliveryInstructions({ ...deliveryInstructions, noBell: e.target.checked })}
              />
              <span>🔕 Don&apos;t Ring Bell</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={deliveryInstructions.leaveAtGate}
                onChange={(e) => setDeliveryInstructions({ ...deliveryInstructions, leaveAtGate: e.target.checked })}
              />
              <span>🚪 Leave at Gate</span>
            </label>
          </div>
        </div>
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${totalCartAmount.toFixed(2)} <span className="inr-subtext">(₹{(totalCartAmount * USD_TO_INR).toFixed(2)})</span></p>
            </div>
            <hr />
            {discount > 0 && (
              <>
                <div className="cart-total-details" style={{ color: '#22c55e' }}>
                  <p>Promo ({promoCode})</p>
                  <p>-${discount.toFixed(2)}</p>
                </div>
                <hr />
              </>
            )}
            {goldDiscount > 0 && (
              <>
                <div className="cart-total-details" style={{ color: '#eab308' }}>
                  <p>👑 Gold / VIP Extra 10%</p>
                  <p>-${goldDiscount.toFixed(2)}</p>
                </div>
                <hr />
              </>
            )}
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${deliveryFee}</p>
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

          <div className="payment-method-box">
            <h3>Payment Method</h3>
            <label className={`payment-option ${paymentMethod === "COD" ? "selected" : ""}`}>
              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={() => setPaymentMethod("COD")}
              />
              <span>💵 Cash on Delivery (COD)</span>
            </label>
            <label className={`payment-option ${paymentMethod === "Stripe" ? "selected" : ""}`}>
              <input
                type="radio"
                name="paymentMethod"
                value="Stripe"
                checked={paymentMethod === "Stripe"}
                onChange={() => setPaymentMethod("Stripe")}
              />
              <span>💳 Online Payment (Stripe)</span>
            </label>
          </div>

          <button type='submit' disabled={submitting}>
            {submitting ? "PROCESSING..." : paymentMethod === "COD" ? "PLACE COD ORDER" : "PROCEED TO PAYMENT"}
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
