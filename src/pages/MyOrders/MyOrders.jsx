import { useContext, useEffect, useState, useCallback } from 'react';
import './MyOrders.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { assets } from '../../assets/assets';
import Delivery3DTracker from '../../components/ThreeD/Delivery3DTracker';
import { useNavigate } from 'react-router-dom';

const MyOrders = () => {
  const { url, token, addToCart, showToast } = useContext(StoreContext);
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const fetchOrders = useCallback(async () => {
    if (!token) return;
    try {
      const response = await axios.post(`${url}/api/order/userorders`, {}, { headers: { token } });
      if (response.data.success) {
        setData((response.data.data || []).slice().reverse());
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  }, [url, token]);

  useEffect(() => {
    let isMounted = true;
    const loadOrders = async () => {
      if (!token) return;
      try {
        const response = await axios.post(`${url}/api/order/userorders`, {}, { headers: { token } });
        if (isMounted && response.data.success) {
          setData((response.data.data || []).slice().reverse());
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };
    loadOrders();
    return () => {
      isMounted = false;
    };
  }, [url, token]);

  const handleReorder = async (items) => {
    for (const item of items) {
      if (item._id) {
        for (let i = 0; i < (item.quantity || 1); i++) {
          await addToCart(item._id);
        }
      }
    }
    showToast("Items added to cart! Ready to checkout.", "success");
    navigate("/cart");
  };

  const getStepIndex = (status) => {
    if (status === "Delivered") return 2;
    if (status === "Out for delivery") return 1;
    return 0;
  };

  return (
    <div className='my-orders'>
      <div className="my-orders-header">
        <h2>My Orders &amp; Live Tracking</h2>
        <button type="button" className="refresh-orders-btn" onClick={fetchOrders}>
          🔄 Refresh Status
        </button>
      </div>

      <div className="container">
        {data.length === 0 ? (
          <div className="empty-orders-box">
            <p>You haven&apos;t placed any orders yet.</p>
          </div>
        ) : (
          data.map((order) => {
            const step = getStepIndex(order.status);
            return (
              <div key={order._id} className='my-orders-card'>
                <div className='my-orders-order'>
                  <img src={assets.parcel_icon} alt="parcel icon" />
                  <div>
                    <p className="order-items-text">
                      {order.items.map((item, idx) => (
                        <span key={idx}>
                          {item.name} x {item.quantity}{idx === order.items.length - 1 ? '' : ', '}
                        </span>
                      ))}
                    </p>
                    <span className="order-meta-sub">
                      {order.paymentMethod || 'Stripe'} • {order.payment ? 'Paid' : 'Pay on Delivery'}
                    </span>
                  </div>
                  <p>${Number(order.amount).toFixed(2)}</p>
                  <p>Items: {order.items.length}</p>
                  <p><span>&#x25cf;</span> <b>{order.status}</b></p>
                  <div className="order-action-btns">
                    <button type="button" onClick={fetchOrders}>Track Order</button>
                    <button type="button" className="reorder-btn" onClick={() => handleReorder(order.items)}>
                      ↻ Reorder
                    </button>
                  </div>
                </div>

                {/* 3D Live Delivery Route Visualizer */}
                <div className="order-3d-tracker-wrap">
                  <Delivery3DTracker status={order.status} />
                  <div className="order-timeline">
                    <span className={step >= 0 ? "step-active" : ""}>🍳 Food Processing</span>
                    <span className={step >= 1 ? "step-active" : ""}>🛵 Out for Delivery</span>
                    <span className={step >= 2 ? "step-active" : ""}>🏠 Delivered</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default MyOrders;
