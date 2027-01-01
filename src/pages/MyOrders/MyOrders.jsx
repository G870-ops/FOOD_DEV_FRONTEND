import { useContext, useEffect, useState, useCallback } from 'react';
import './MyOrders.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { assets } from '../../assets/assets';
import Delivery3DTracker from '../../components/ThreeD/Delivery3DTracker';
import { useNavigate } from 'react-router-dom';
import { jsPDF } from 'jspdf';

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

  const downloadInvoicePdf = (order) => {
    const doc = new jsPDF();
    const shortId = String(order._id || '').slice(-8).toUpperCase();
    const orderDate = order.date ? new Date(order.date).toLocaleString() : new Date().toLocaleString();

    // Header
    doc.setFillColor(255, 99, 71);
    doc.rect(0, 0, 210, 32, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text('QuickBite.', 16, 18);
    doc.setFontSize(10);
    doc.text('OFFICIAL ORDER INVOICE', 16, 26);
    doc.text(`Invoice #QB-${shortId}`, 150, 20);

    // Order & Customer Info
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(11);
    let y = 44;
    doc.text(`Date: ${orderDate}`, 16, y);
    doc.text(`Status: ${order.status}`, 130, y);
    y += 7;
    doc.text(`Payment: ${order.paymentMethod || 'Stripe'} (${order.payment ? 'Paid' : 'Pay on Delivery'})`, 16, y);
    doc.text(`Slot: ${order.deliverySlot || 'Express'}`, 130, y);

    if (order.address) {
      y += 10;
      doc.setFontSize(12);
      doc.text('Delivery Address:', 16, y);
      doc.setFontSize(10);
      y += 6;
      doc.text(`${order.address.firstName || ''} ${order.address.lastName || ''} (${order.address.phone || ''})`, 16, y);
      y += 5;
      doc.text(`${order.address.street || ''}, ${order.address.city || ''}, ${order.address.state || ''} ${order.address.zipcode || ''}`, 16, y);
    }

    // Items Table Header
    y += 12;
    doc.setFillColor(241, 245, 249);
    doc.rect(16, y - 5, 178, 8, 'F');
    doc.setFontSize(10);
    doc.text('Item', 18, y);
    doc.text('Qty', 125, y);
    doc.text('Price', 150, y);
    doc.text('Total', 175, y);
    y += 8;

    (order.items || []).forEach((item) => {
      const qty = Number(item.quantity || 1);
      const price = Number(item.price || 0);
      doc.text(String(item.name || 'Dish').slice(0, 45), 18, y);
      doc.text(String(qty), 127, y);
      doc.text(`$${price.toFixed(2)}`, 150, y);
      doc.text(`$${(price * qty).toFixed(2)}`, 175, y);
      y += 7;
    });

    // Totals
    y += 4;
    doc.line(16, y, 194, y);
    y += 8;
    if (order.discount > 0) {
      doc.text(`Promo Discount (${order.promoCode || 'PROMO'}): -$${Number(order.discount).toFixed(2)}`, 120, y);
      y += 6;
    }
    if (order.deliveryTip > 0) {
      doc.text(`Delivery Partner Tip: $${Number(order.deliveryTip).toFixed(2)}`, 120, y);
      y += 6;
    }
    doc.setFontSize(13);
    doc.text(`Grand Total: $${Number(order.amount).toFixed(2)} (Rs. ${(Number(order.amount) * 95.08).toFixed(0)})`, 110, y + 2);

    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text('Thank you for ordering with QuickBite! Support: goutamgupta604@gmail.com', 16, 280);

    doc.save(`QuickBite_Invoice_${shortId}.pdf`);
    showToast(`Downloaded Invoice #QB-${shortId}.pdf 📄`, "success");
  };

  const getStepIndex = (status) => {
    if (status === "Cancelled") return -1;
    if (status === "Delivered") return 3;
    if (status === "Out for delivery") return 2;
    if (status === "Order Confirmed") return 1;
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
            const isCancelled = order.status === "Cancelled";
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
                  <p>
                    <span style={{ color: isCancelled ? '#ef4444' : undefined }}>&#x25cf;</span>{' '}
                    <b style={{ color: isCancelled ? '#ef4444' : undefined }}>{order.status}</b>
                  </p>
                  <div className="order-action-btns">
                    <button type="button" onClick={fetchOrders}>Track Order</button>
                    <button type="button" onClick={() => downloadInvoicePdf(order)} style={{ background: '#0f172a', color: '#fff' }}>
                      📄 Invoice PDF
                    </button>
                    <button type="button" className="reorder-btn" onClick={() => handleReorder(order.items)}>
                      ↻ Reorder
                    </button>
                  </div>
                </div>

                {/* Live Delivery Route Visualizer */}
                {!isCancelled && (
                  <div className="order-3d-tracker-wrap">
                    <Delivery3DTracker status={order.status} />
                    <div className="order-timeline">
                      <span className={step >= 0 ? "step-active" : ""}>🍳 Preparing</span>
                      <span className={step >= 1 ? "step-active" : ""}>✓ Confirmed</span>
                      <span className={step >= 2 ? "step-active" : ""}>🛵 Out for Delivery</span>
                      <span className={step >= 3 ? "step-active" : ""}>🏠 Delivered</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default MyOrders;
