import { useState, useContext } from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import AppDownload from '../../components/AppDownload/AppDownload'
import { StoreContext } from '../../context/StoreContext'
import '../../components/SuperApp/SuperApp.css'

const OFFERS = [
  { code: 'FIRST50', title: '50% OFF • FIRST50', desc: 'Flat 50% off (up to $15) on your order' },
  { code: 'FLASH15', title: '15% OFF + FREE DEL', desc: '10-Min Express Deal' },
  { code: 'WELCOME10', title: '$10 FLAT OFF', desc: 'Welcome Feast Offer' },
  { code: 'FREEDEL', title: 'FREE DELIVERY', desc: 'Zero delivery fee on your order' }
];

const Home = () => {
  const [category, setCategory] = useState("All");
  const { applyPromoCode } = useContext(StoreContext);

  return (
    <div>
      <Header />
      <div className="offers-strip">
        {OFFERS.map((offer) => (
          <div key={offer.code} className="offer-card">
            <div>
              <strong>{offer.title} • {offer.code}</strong>
              <span>{offer.desc}</span>
            </div>
            <button type="button" onClick={() => applyPromoCode(offer.code)}>Apply</button>
          </div>
        ))}
      </div>
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category} />
      <AppDownload />
    </div>
  )
}

export default Home
