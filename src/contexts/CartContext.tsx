import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Coffee {
  id: number;
  name: string;
  origin: string;
  variety: string;
  process: string;
  notes: string[];
  image: string;
  roast: string;
  price: number;
}

interface CartItem extends Coffee {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (coffee: Coffee) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('terrazul-cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('terrazul-cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (coffee: Coffee) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === coffee.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === coffee.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...coffee, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
