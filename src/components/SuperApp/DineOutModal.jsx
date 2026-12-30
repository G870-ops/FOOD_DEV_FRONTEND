import { useState, useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import './SuperApp.css';

const PARTNER_RESTAURANTS = [
  'The Spice Route Bistro (20% Off Bill)',
  'Neo Tokyo Ramen & Sushi (15% Off)',
  'Royal Tandoor Courtyard (Free Dessert)',
  'Woodfire Artisanal Pizzeria (25% Off)'
];

const DineOutModal = ({ onClose }) => {
  const { isGoldMember, toggleGoldMember, dineBookings, addDineBooking } = useContext(StoreContext);
  const [restaurant, setRestaurant] = useState(PARTNER_RESTAURANTS[0]);
  const [date, setDate] = useState('2026-12-31');
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState(2);

  const handleBook = (e) => {
    e.preventDefault();
    addDineBooking({ restaurant, date, time, guests });
  };

  return (
    <div className="super-modal-backdrop" onClick={onClose}>
      <div className="super-modal super-modal-wide" onClick={(e) => e.stopPropagation()}>
        <button className="super-modal-close" onClick={onClose}>✕</button>

        <div className="gold-pass-banner">
          <div>
            <h3>👑 Zomato Gold / Swiggy One Pass</h3>
            <p>Unlock Unlimited FREE Delivery + Extra 10% Off + Priority 10-Min Dispatch</p>
          </div>
          <button
            type="button"
            className={`gold-toggle-btn ${isGoldMember ? 'active' : ''}`}
            onClick={toggleGoldMember}
          >
            {isGoldMember ? '✓ Active Member' : 'Activate Free Trial'}
          </button>
        </div>

        <h3 style={{ marginTop: '18px' }}>🍽️ Dine-Out Table Reservation</h3>
        <p className="super-modal-sub">Book a table instantly &amp; pay via app for guaranteed dining discounts</p>

        <form className="dine-form" onSubmit={handleBook}>
          <select value={restaurant} onChange={(e) => setRestaurant(e.target.value)}>
            {PARTNER_RESTAURANTS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <div className="dine-row">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
            <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
              {[1, 2, 3, 4, 6, 8].map((n) => (
                <option key={n} value={n}>{n} Guests</option>
              ))}
            </select>
          </div>
          <button type="submit" className="dine-submit-btn">Reserve Table Now</button>
        </form>

        {dineBookings.length > 0 && (
          <div className="dine-bookings-list">
            <h4>Your Upcoming Reservations ({dineBookings.length})</h4>
            {dineBookings.slice(0, 3).map((b) => (
              <div key={b.id} className="dine-booking-item">
                <span><strong>{b.restaurant}</strong></span>
                <span>{b.date} at {b.time} • {b.guests} Guests</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DineOutModal;
