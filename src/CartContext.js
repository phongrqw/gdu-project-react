import React, { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext();

const getInitialCart = () => {
  try {
    const savedCart = localStorage.getItem('myAppCart');
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error("Lỗi khi đọc giỏ hàng từ localStorage:", error);
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(getInitialCart);
  
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem('myAppCart', JSON.stringify(cart));
  }, [cart]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const addToCart = (productToAdd) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === productToAdd.id);
      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...productToAdd, quantity: 1 }];
      }
    });
    showToast("Đã thêm vào giỏ hàng!", "success");
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => {
      return prevCart.filter((item) => item.id !== productId);
    });
    showToast("Đã xóa sản phẩm.", "error");
  };

  const updateQuantity = (productId, amount) => {
     setCart((prevCart) => {
       return prevCart.map(item => {
         if (item.id === productId) {
           const newQuantity = item.quantity + amount;
           return { ...item, quantity: newQuantity };
         }
         return item;
       }).filter(item => item.quantity > 0);
     });
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        clearCart,
        toast, 
        showToast 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};