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
    showToast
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
  const deliveryFee = totalCartAmount === 0 || freeDelivery ? 0 : 2;
  const USD_TO_INR = 95.08;
  const totalUSD = totalCartAmount === 0 ? 0 : Math.max(0, totalCartAmount - discount + deliveryFee);
  const totalINR = totalUSD * USD_TO_INR;

  const placeOrder = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    let orderItems = [];

    food_list.forEach((item) => {
      if (cartItems[item._id] > 0) {
        let itemInfo = { ...item, quantity: cartItems[item._id] };
        orderItems.push(itemInfo);
      }
    });

    let orderData = {
      address: data,
      items: orderItems,
      amount: Number(totalUSD.toFixed(2)),
      promoCode,
      discount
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
        if (response.data.success) {
          const { session_url } = response.data;
          clearPromoCode();
          window.location.replace(session_url);
        } else {
          showToast("Error initiating Stripe payment", "error");
        }
      }
    } catch (error) {
      console.error("Payment error:", error);
      showToast("Something went wrong while placing the order.", "error");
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
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${deliveryFee}</p>
            </div>
            <hr />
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
