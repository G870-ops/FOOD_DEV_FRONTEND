import { useState, useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import './SuperApp.css';

const QUICK_PROMPTS = [
  { label: 'Best Promo Codes?', reply: 'Use TOMATO20 (20% off), WELCOME10 ($10 off), BLINK10 (15% off + Free Delivery), or FREEDEL!' },
  { label: '10-Min Delivery?', reply: 'Items in "10-Min Mart" dispatch via Blinkit Express in 8–10 mins to your pinned address.' },
  { label: 'How to get Free Delivery?', reply: 'Order $25+ OR activate Zomato Gold / Swiggy One Pass in the Dine-Out / VIP menu!' }
];

const SupportChatWidget = () => {
  const { location } = useContext(StoreContext);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: `Hi! Need help with your order to ${location.label} (${location.eta})?` }
  ]);
  const [input, setInput] = useState('');

  const sendMsg = (text, presetReply) => {
    if (!text.trim()) return;
    const reply =
      presetReply ||
      'Thanks! Our 24x7 Zomato/Swiggy/Blinkit Priority Support team is tracking your request. Try promo BLINK10 for 15% off!';
    setMessages((prev) => [...prev, { from: 'user', text }, { from: 'bot', text: reply }]);
    setInput('');
  };

  return (
    <div className="support-widget-wrap">
      {open && (
        <div className="support-chat-box">
          <div className="support-chat-head">
            <span>🎧 24x7 Priority Help</span>
            <button type="button" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="support-chat-msgs">
            {messages.map((m, i) => (
              <div key={i} className={`chat-bubble ${m.from}`}>{m.text}</div>
            ))}
          </div>
          <div className="support-quick-chips">
            {QUICK_PROMPTS.map((q) => (
              <button key={q.label} type="button" onClick={() => sendMsg(q.label, q.reply)}>
                {q.label}
              </button>
            ))}
          </div>
          <form
            className="support-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              sendMsg(input);
            }}
          >
            <input
              type="text"
              placeholder="Ask about orders, refunds, offers..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
      <button
        type="button"
        className="support-fab"
        onClick={() => setOpen((p) => !p)}
        title="24x7 Support & Offers Assistant"
      >
        {open ? '✕' : '💬 Help'}
      </button>
    </div>
  );
};

export default SupportChatWidget;
