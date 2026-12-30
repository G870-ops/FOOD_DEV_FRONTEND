import { useState, useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import './SuperApp.css';

const PRESET_LOCATIONS = [
  { label: 'Home', address: 'MG Road, Sector 14', eta: '10-15 mins' },
  { label: 'Work', address: 'Cyber Hub, Tower B', eta: '12-18 mins' },
  { label: 'Hostel / PG', address: 'University Enclave, Block C', eta: '15-22 mins' }
];

const LocationModal = ({ onClose }) => {
  const { location, updateLocation } = useContext(StoreContext);
  const [customAddr, setCustomAddr] = useState(location.address || '');
  const [customLabel, setCustomLabel] = useState('Other');

  const handleSaveCustom = (e) => {
    e.preventDefault();
    if (!customAddr.trim()) return;
    updateLocation({
      label: customLabel,
      address: customAddr.trim(),
      eta: '10-18 mins'
    });
    onClose();
  };

  return (
    <div className="super-modal-backdrop" onClick={onClose}>
      <div className="super-modal" onClick={(e) => e.stopPropagation()}>
        <button className="super-modal-close" onClick={onClose}>✕</button>
        <h3>📍 Select Delivery Location</h3>
        <p className="super-modal-sub">Blinkit 10-Min Express &amp; Swiggy/Zomato Hyperlocal ETA</p>

        <div className="loc-presets">
          {PRESET_LOCATIONS.map((loc) => (
            <button
              key={loc.label}
              type="button"
              className={`loc-preset-card ${location.label === loc.label ? 'active' : ''}`}
              onClick={() => {
                updateLocation(loc);
                onClose();
              }}
            >
              <div>
                <strong>{loc.label}</strong>
                <p>{loc.address}</p>
              </div>
              <span className="eta-pill">⚡ {loc.eta}</span>
            </button>
          ))}
        </div>

        <form className="loc-custom-form" onSubmit={handleSaveCustom}>
          <select value={customLabel} onChange={(e) => setCustomLabel(e.target.value)}>
            <option value="Home">Home</option>
            <option value="Work">Work</option>
            <option value="Other">Other</option>
          </select>
          <input
            type="text"
            placeholder="Enter full street, landmark, or pincode..."
            value={customAddr}
            onChange={(e) => setCustomAddr(e.target.value)}
            required
          />
          <button type="submit">Confirm</button>
        </form>
      </div>
    </div>
  );
};

export default LocationModal;
