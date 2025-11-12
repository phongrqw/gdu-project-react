import React from 'react';
import { useCart } from './CartContext'; 
import './Toast.css';

const Toast = () => {
  const { toast } = useCart();

  if (!toast) {
    return null;
  }

  return (
    <div className={`toast-notification ${toast.type}`}>
      {toast.message}
    </div>
  );
};

export default Toast;