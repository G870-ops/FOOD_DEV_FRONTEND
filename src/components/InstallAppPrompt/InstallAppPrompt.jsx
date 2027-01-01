import { useEffect, useState } from 'react';

const InstallAppPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (!deferredPrompt || dismissed) return null;

  const handleInstall = async () => {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: '12px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 1500,
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '8px 14px',
      borderRadius: '50px',
      background: 'rgba(15, 23, 42, 0.94)',
      color: '#fff',
      border: '1px solid #00ffcc',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.35)',
      fontSize: '12px',
      whiteSpace: 'nowrap'
    }}>
      <span>📲 Install QuickBite App</span>
      <button
        type="button"
        onClick={handleInstall}
        style={{
          padding: '4px 10px',
          borderRadius: '20px',
          border: 'none',
          background: 'tomato',
          color: '#fff',
          fontWeight: 700,
          fontSize: '11px',
          cursor: 'pointer'
        }}
      >
        Install
      </button>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        style={{
          background: 'transparent',
          border: 'none',
          color: '#94a3b8',
          cursor: 'pointer',
          fontSize: '13px'
        }}
      >
        ✕
      </button>
    </div>
  );
};

export default InstallAppPrompt;
