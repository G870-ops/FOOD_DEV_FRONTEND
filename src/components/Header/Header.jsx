import { useState } from 'react'
import './Header.css'

const Header = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const scrollToMenu = () => {
    const el = document.getElementById('explore-menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      className='header'
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="header-bg-live"
        style={{
          transform: `translate3d(${-offset.x}px, ${-offset.y}px, 0) scale(1.06)`
        }}
        aria-hidden="true"
      />
      <div className="header-bg-shimmer" aria-hidden="true" />
      <div className="header-contents">
        <h2>Order your favourite food here</h2>
        <p>Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time.</p>
        <button onClick={scrollToMenu}>View Menu</button>
      </div>
    </div>
  )
}

export default Header
