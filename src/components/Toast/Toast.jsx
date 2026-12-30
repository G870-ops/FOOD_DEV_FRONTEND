import './Toast.css';

const Toast = ({ toasts, removeToast }) => {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`toast-item toast-${t.type || 'info'}`}
          onClick={() => removeToast(t.id)}
        >
          <span className="toast-icon">
            {t.type === 'success' ? '✓' : t.type === 'error' ? '!' : '✦'}
          </span>
          <span className="toast-msg">{t.message}</span>
        </div>
      ))}
    </div>
  );
};

export default Toast;
