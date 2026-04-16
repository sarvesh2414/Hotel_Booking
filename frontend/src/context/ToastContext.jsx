import React, { createContext, useContext, useState } from 'react';

const ToastContext = createContext(null);
export const useToast = () => useContext(ToastContext);

let toastId = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info', subtitle = '', duration = 4000) => {
    const id = ++toastId;
    setToasts(prev => [...prev, { id, message, type, subtitle }]);
    setTimeout(() => removeToast(id), duration);
    return id;
  };

  const removeToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

  const toast = {
    success: (msg, sub) => addToast(msg, 'success', sub),
    error: (msg, sub) => addToast(msg, 'error', sub),
    info: (msg, sub) => addToast(msg, 'info', sub),
    warning: (msg, sub) => addToast(msg, 'warning', sub),
  };

  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            <span className="toast-icon">{icons[t.type]}</span>
            <div className="toast-msg">
              {t.message}
              {t.subtitle && <small>{t.subtitle}</small>}
            </div>
            <button className="toast-close" onClick={() => removeToast(t.id)}>✕</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
