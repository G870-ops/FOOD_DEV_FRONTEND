import { useEffect, useRef, useState, useContext } from 'react';
import * as THREE from 'three';
import './Dish3DModal.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';

const Dish3DModal = ({ dish, imageUrl, onClose }) => {
  const mountRef = useRef(null);
  const {
    cartItems,
    addToCart,
    removeFromCart,
    favorites,
    toggleFavorite,
    theme,
    url,
    user,
    showToast,
    fetchFoodList,
    customizations,
    setItemCustomization,
    getPortionExtra
  } = useContext(StoreContext);

  const currentCustom = customizations[dish._id] || {
    portion: 'Regular',
    spice: dish.spiceLevel || 'Medium',
    note: ''
  };
  const extraPrice = getPortionExtra(dish._id);

  const [autoSpin, setAutoSpin] = useState(true);
  const [zoom, setZoom] = useState(5.2);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isFav = favorites.includes(dish._id);
  const count = cartItems[dish._id] || 0;
  const autoSpinRef = useRef(autoSpin);
  const zoomRef = useRef(zoom);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2.2, zoomRef.current);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const isDark = theme === 'dark';
    const accent = isDark ? 0x00ffcc : 0xff6347;

    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const spot = new THREE.DirectionalLight(0xffffff, 1.6);
    spot.position.set(3, 6, 4);
    scene.add(spot);

    const group = new THREE.Group();
    scene.add(group);

    // 3D Ceramic Pedestal Plate
    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.35, 0.2, 48),
      new THREE.MeshStandardMaterial({
        color: isDark ? 0x16213e : 0xf8fafc,
        roughness: 0.2,
        metalness: 0.35
      })
    );
    group.add(plate);

    // Holographic Outer Ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.95, 0.04, 16, 64),
      new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 0.7
      })
    );
    ring.rotation.x = Math.PI / 2;
    group.add(ring);

    // 3D Textured Dish Medallion
    const loader = new THREE.TextureLoader();
    const texture = loader.load(imageUrl);
    const dishMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 1.42, 0.14, 48),
      [
        new THREE.MeshStandardMaterial({ color: accent, roughness: 0.4 }),
        new THREE.MeshStandardMaterial({ map: texture, roughness: 0.35 }),
        new THREE.MeshStandardMaterial({ color: 0x334155 })
      ]
    );
    dishMesh.position.y = 0.16;
    group.add(dishMesh);

    // Floating garnish spheres
    const sparks = [];
    for (let i = 0; i < 8; i++) {
      const s = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 12, 12),
        new THREE.MeshStandardMaterial({
          color: accent,
          emissive: accent,
          emissiveIntensity: 0.8
        })
      );
      s.userData = { angle: (i / 8) * Math.PI * 2 };
      group.add(s);
      sparks.push(s);
    }

    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotY = 0;
    let rotX = 0.25;

    const onDown = (e) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e) => {
      if (!dragging) return;
      rotY += (e.clientX - prevX) * 0.012;
      rotX = Math.max(-0.5, Math.min(0.9, rotX + (e.clientY - prevY) * 0.008));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!dragging && autoSpinRef.current) {
        rotY += 0.01;
      }
      group.rotation.y += (rotY - group.rotation.y) * 0.12;
      group.rotation.x += (rotX - group.rotation.x) * 0.12;
      camera.position.z += (zoomRef.current - camera.position.z) * 0.1;

      sparks.forEach((s, idx) => {
        const a = s.userData.angle + t * 1.1;
        s.position.set(
          Math.cos(a) * 1.95,
          0.25 + Math.sin(t * 2.5 + idx) * 0.18,
          Math.sin(a) * 1.95
        );
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      texture.dispose();
      renderer.dispose();
      if (container.contains(dom)) {
        container.removeChild(dom);
      }
    };
  }, [imageUrl, theme]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    setSubmitting(true);
    try {
      const res = await axios.post(`${url}/api/food/review`, {
        foodId: dish._id,
        userName: user?.name || 'Guest Foodie',
        rating: reviewRating,
        comment: reviewComment.trim()
      });
      if (res.data.success) {
        showToast('Thanks for your review!', 'success');
        setReviewComment('');
        await fetchFoodList();
      } else {
        showToast(res.data.message || 'Could not post review', 'error');
      }
    } catch {
      showToast('Failed to submit review', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const reviews = dish.reviews || [];

  return (
    <div className="dish3d-backdrop" onClick={onClose}>
      <div className="dish3d-modal" onClick={(e) => e.stopPropagation()}>
        <button className="dish3d-close" onClick={onClose} aria-label="Close 3D modal">
          ✕
        </button>

        <div className="dish3d-left">
          <div className="dish3d-stage" ref={mountRef} />
          <div className="dish3d-controls">
            <button
              type="button"
              className={`dish3d-ctrl-btn ${autoSpin ? 'active' : ''}`}
              onClick={() => setAutoSpin((p) => !p)}
            >
              {autoSpin ? '⏸ Pause Spin' : '▶ Auto Spin'}
            </button>
            <label className="dish3d-zoom">
              Zoom
              <input
                type="range"
                min="3.5"
                max="7.5"
                step="0.1"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
              />
            </label>
          </div>
          <p className="dish3d-hint">Drag anywhere on the 3D plate to inspect 360°</p>
        </div>

        <div className="dish3d-right">
          <div className="dish3d-badges">
            <span className={`veg-badge ${dish.isVeg === false ? 'nonveg' : 'veg'}`}>
              {dish.isVeg === false ? '● Non-Veg' : '● Pure Veg'}
            </span>
            <span className="prep-badge">⏱ {dish.prepTime || 25} mins</span>
            <span className="rating-badge">★ {dish.rating || 4.5}</span>
          </div>

          <h2>{dish.name}</h2>
          <p className="dish3d-desc">{dish.description}</p>

          <div className="dish3d-price-row">
            <div>
              <span className="dish3d-price">${dish.price + extraPrice}</span>
              <span className="dish3d-inr"> (₹{((dish.price + extraPrice) * 95.08).toFixed(0)})</span>
            </div>
            <button
              type="button"
              className={`fav-pill-btn ${isFav ? 'fav-active' : ''}`}
              onClick={() => toggleFavorite(dish._id)}
            >
              {isFav ? '♥ Saved' : '♡ Save'}
            </button>
          </div>

          {/* Portion, Spice & Cooking Instructions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <select
                value={currentCustom.portion}
                onChange={(e) => setItemCustomization(dish._id, { portion: e.target.value })}
                style={{ flex: 1, padding: '6px 8px', borderRadius: '8px', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', fontSize: '12px' }}
              >
                <option value="Regular">Portion: Regular</option>
                <option value="Medium">Portion: Medium (+$2)</option>
                <option value="Large">Portion: Large (+$4)</option>
              </select>
              <select
                value={currentCustom.spice}
                onChange={(e) => setItemCustomization(dish._id, { spice: e.target.value })}
                style={{ flex: 1, padding: '6px 8px', borderRadius: '8px', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', fontSize: '12px' }}
              >
                <option value="Mild">Spice: Mild</option>
                <option value="Medium">Spice: Medium</option>
                <option value="Spicy">Spice: Spicy 🔥</option>
                <option value="Sweet">Taste: Sweet</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Cooking note (e.g., extra cheese, no onion/garlic)..."
              value={currentCustom.note || ''}
              onChange={(e) => setItemCustomization(dish._id, { note: e.target.value })}
              style={{ padding: '7px 10px', borderRadius: '8px', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', fontSize: '12px' }}
            />
          </div>

          <div className="dish3d-cart-row">
            {count === 0 ? (
              <button
                type="button"
                className="dish3d-add-btn"
                onClick={() => addToCart(dish._id)}
              >
                + Add to Cart
              </button>
            ) : (
              <div className="dish3d-qty-box">
                <button type="button" onClick={() => removeFromCart(dish._id)}>−</button>
                <span>{count} in cart</span>
                <button type="button" onClick={() => addToCart(dish._id)}>+</button>
              </div>
            )}
          </div>

          <div className="dish3d-reviews">
            <h4>Customer Reviews ({reviews.length})</h4>
            <div className="reviews-list">
              {reviews.length === 0 ? (
                <p className="no-reviews">No reviews yet. Be the first to review!</p>
              ) : (
                reviews.slice(-4).reverse().map((r, i) => (
                  <div key={i} className="review-card">
                    <div className="review-top">
                      <strong>{r.userName}</strong>
                      <span>{'★'.repeat(r.rating || 5)}</span>
                    </div>
                    <p>{r.comment}</p>
                  </div>
                ))
              )}
            </div>

            <form className="review-form" onSubmit={handleReviewSubmit}>
              <div className="review-form-row">
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                >
                  <option value={5}>★★★★★ (5)</option>
                  <option value={4}>★★★★☆ (4)</option>
                  <option value={3}>★★★☆☆ (3)</option>
                  <option value={2}>★★☆☆☆ (2)</option>
                  <option value={1}>★☆☆☆☆ (1)</option>
                </select>
                <input
                  type="text"
                  placeholder="Write a quick review..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  required
                />
                <button type="submit" disabled={submitting}>
                  {submitting ? '...' : 'Post'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dish3DModal;
