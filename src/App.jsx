import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import { useState, useContext } from 'react'
import LoginPopup from './components/LoginPopup/LoginPopup'
import Verify from './pages/Verify/Verify'
import MyOrders from './pages/MyOrders/MyOrders'
import ThreeBackground from './components/ThreeD/ThreeBackground'
import Toast from './components/Toast/Toast'
import FloatingCartBar from './components/SuperApp/FloatingCartBar'
import SupportChatWidget from './components/SuperApp/SupportChatWidget'
import MobileBottomNav from './components/MobileBottomNav/MobileBottomNav'
import InstallAppPrompt from './components/InstallAppPrompt/InstallAppPrompt'
import { StoreContext } from './context/StoreContext'

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const { toasts, removeToast } = useContext(StoreContext);

  return (
    <>
      <ThreeBackground />
      <Toast toasts={toasts} removeToast={removeToast} />
      {showLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
      <div className='App'>
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<PlaceOrder />} />
          <Route path='/verify' element={<Verify />} />
          <Route path='/myorders' element={<MyOrders />} />
          <Route path='*' element={<Home />} />
        </Routes>
      </div>
      <Footer />
      <FloatingCartBar />
      <SupportChatWidget />
      <MobileBottomNav setShowLogin={setShowLogin} />
      <InstallAppPrompt />
    </>
  )
}

export default App
