import { useState, useContext } from 'react';
import './FoodItem.css';
import { assets, food_list } from '../../assets/assets';
import { StoreContext } from '../../context/StoreContext';
import Dish3DModal from '../ThreeD/Dish3DModal';

const FoodItem = ({ id, name, price, description, image, dish }) => {
  const { cartItems, addToCart, removeFromCart, url, favorites, toggleFavorite } = useContext(StoreContext);

  const [showInr, setShowInr] = useState(false);
  const USD_TO_INR = 95.08;

  // Existing inline 3D card overlay toggle
  const [isRotating3D, setIsRotating3D] = useState(false);
  // Full 3D WebGL Turntable + Reviews Modal
  const [show3DModal, setShow3DModal] = useState(false);
  // Real-time 3D mouse tilt state
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const isFav = favorites.includes(id);

  const getFoodIndexFromFilename = (imgName) => {
    if (!imgName || typeof imgName !== 'string') return null;
    const match = imgName.match(/food_(\d+)/i);
    return match ? parseInt(match[1], 10) : null;
  };

  const getFallbackImage = (imgName) => {
    const idx = getFoodIndexFromFilename(imgName);
    if (idx !== null && idx >= 1 && idx <= food_list.length) {
      return food_list[idx - 1].image;
    }
    const normName = name.trim().replace(/\s+/g, ' ').toLowerCase();
    const staticItem = food_list.find(
      (item) => item.name.trim().replace(/\s+/g, ' ').toLowerCase() === normName
    );
    return staticItem ? staticItem.image : assets.header_img;
  };

  const getImageUrl = (imgName) => {
    if (!imgName) return getFallbackImage(imgName);
    if (
      imgName.startsWith('http://') ||
      imgName.startsWith('https://') ||
      imgName.startsWith('data:') ||
      imgName.startsWith('blob:') ||
      imgName.startsWith('/assets/') ||
      imgName.startsWith('/')
    ) {
      return imgName;
    }
    const staticImg = getFallbackImage(imgName);
    if (staticImg) return staticImg;
    return `${url}/images/${imgName}`;
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 12 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const resolvedImage = getImageUrl(image);
  const dishObj = dish || { _id: id, name, price, description, image };

  return (
    <>
      <div
        className="food-item-3d-wrap"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          className='food-item'
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
          }}
        >
          <div className="food-item-img-container">
            <img
              className='food-item-image'
              src={resolvedImage}
              alt={name}
              onClick={() => setShow3DModal(true)}
              style={{ cursor: 'pointer' }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = getFallbackImage(image);
              }}
            />

            {/* Existing Interactive Card Preview Button Badge */}
            <button
              type="button"
              className="inspect-3d-btn"
              onClick={() => setIsRotating3D(!isRotating3D)}
            >
              {isRotating3D ? "✨ Close View" : "🔄 Spin View"}
            </button>

            {/* Full Stage & Reviews Button */}
            <button
              type="button"
              className="inspect-3d-stage-btn"
              onClick={() => setShow3DModal(true)}
            >
              ✨ Dish Details &amp; Reviews
            </button>

            {/* Favorite Heart Button */}
            <button
              type="button"
              className={`food-fav-btn ${isFav ? 'is-fav' : ''}`}
              onClick={() => toggleFavorite(id)}
              title={isFav ? "Remove from favorites" : "Save to favorites"}
            >
              {isFav ? '♥' : '♡'}
            </button>

            {/* Blinkit 10-Min Express Badge */}
            {(dishObj.isExpress || (dishObj.prepTime && dishObj.prepTime <= 10)) && (
              <div className="express-10min-badge">⚡ 10 MINS</div>
            )}

            {/* Existing Conditional Interactive 3D Card Simulation Overlay */}
            {isRotating3D && (
              <div className="interactive-3d-viewer">
                <div className="rotating-dish-model">
                  <img
                    src={resolvedImage}
                    alt="3D preview"
                    className="ring-spin"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = getFallbackImage(image);
                    }}
                  />
                  <p></p>
                </div>
              </div>
            )}

            {!cartItems[id] ? (
              <img
                className='add'
                onClick={() => addToCart(id)}
                src={assets.add_icon_white}
                alt="Add"
              />
            ) : (
              <div className='food-item-counter'>
                <img onClick={() => removeFromCart(id)} src={assets.remove_icon_red} alt="Remove" />
                <p>{cartItems[id]}</p>
                <img onClick={() => addToCart(id)} src={assets.add_icon_green} alt="Add" />
              </div>
            )}
          </div>

          <div className="food-item-info">
            <div className="food-item-name-rating">
              <p onClick={() => setShow3DModal(true)} style={{ cursor: 'pointer' }}>{name}</p>
              <img src={assets.rating_starts} alt="Rating" />
            </div>
            <p className="food-item-desc">{description}</p>

            <div className="food-meta-row">
              <p
                className="food-item-price clickable-price"
                onClick={() => setShowInr(!showInr)}
                title="Click to switch between USD and INR"
              >
                {showInr ? `₹${(price * USD_TO_INR).toFixed(2)}` : `$${price}`}
              </p>

              <div className="food-meta-tags">
                <span className={`food-veg-dot ${dishObj.isVeg === false ? 'nonveg' : ''}`} title={dishObj.isVeg === false ? 'Non-Veg' : 'Pure Veg'} />
                <span>⏱ {dishObj.prepTime || 25}m</span>
                <span className="food-rating-pill">★ {dishObj.rating || 4.5}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {show3DModal && (
        <Dish3DModal
          dish={dishObj}
          imageUrl={resolvedImage}
          onClose={() => setShow3DModal(false)}
        />
      )}
    </>
  );
};

export default FoodItem;
