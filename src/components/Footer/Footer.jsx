import './Footer.css'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
          <div className='quickbite-logo quickbite-footer-logo' onClick={scrollToTop} style={{ cursor: 'pointer' }}>
            <img src='/favicon.svg' alt='QuickBite' style={{ width: '34px', height: '34px', borderRadius: '9px' }} />
            <span>Quick<span>Bite.</span></span>
          </div>

          <p>Food delivery is simply the art of bringing culinary passion straight to your doorstep. From local neighborhood kitchens to gourmet dining, delivery services have connected hungry food lovers with freshly prepared meals ever since the rise of modern hospitality, when visionary chefs and couriers transformed how the world enjoys dining at home.</p>
          <div className="footer-social-icons">
            <a href="https://www.facebook.com/profile.php?id=100073284108773" target="_blank" rel="noopener noreferrer" title="Facebook">
              <img src={assets.facebook_icon || ""} alt="Facebook" />
            </a>
            <a href="https://x.com/GOUTAMGUPT40158" target="_blank" rel="noopener noreferrer" title="Twitter">
              <img src={assets.twitter_icon || ""} alt="Twitter" />
            </a>
            <a href="https://linkedin.com/in/goutam-gupta-0b8422279" target="_blank" rel="noopener noreferrer" title="LinkedIn">
              <img src={assets.linkedin_icon || ""} alt="LinkedIn" />
            </a>
            <a
              href="https://portfolio-goutam-gupta.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              title="Portfolio"
              className="footer-social-circle"
              aria-label="Portfolio"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </a>
            <a
              href="https://github.com/G870-ops"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              className="footer-social-circle"
              aria-label="GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li onClick={() => { navigate('/'); scrollToTop(); }}>Home</li>
            <li onClick={() => { const el = document.getElementById('explore-menu'); if (el) el.scrollIntoView({ behavior: 'smooth' }); else navigate('/'); }}>Explore Menu</li>
            <li onClick={() => navigate('/myorders')}>Track Delivery</li>
            <li onClick={() => navigate('/cart')}>Your Cart</li>
          </ul>
        </div>

        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li><a href="tel:+918343957187" style={{ color: 'inherit', textDecoration: 'none' }}>+91-8343957187</a></li>
            <li><a href="mailto:goutamgupta604@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>goutamgupta604@gmail.com</a></li>
            <li><a href="https://portfolio-goutam-gupta.vercel.app" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>Portfolio</a></li>
            <li><a href="https://github.com/G870-ops" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>GitHub</a></li>
          </ul>
        </div>
      </div>
      <hr />

      <p className="footer-copyright">Copyright © 2027 QuickBite. All Rights Reserved.</p>
    </div>
  )
}

export default Footer
