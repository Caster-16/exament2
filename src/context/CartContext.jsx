/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export const productCatalog = [
  {
    id: 1,
    name: "Laptop Nova 14",
    price: 2899,
    category: "Tecnologia",
    description: "Ligera, rapida y lista para estudio o trabajo diario.",
  },
  {
    id: 2,
    name: "Audifonos Pulse",
    price: 249,
    category: "Audio",
    description: "Sonido nitido con cancelacion de ruido para concentrarte mejor.",
  },
  {
    id: 3,
    name: "Mouse Orbit Pro",
    price: 129,
    category: "Accesorios",
    description: "Ergonomico y preciso para jornadas largas.",
  },
  {
    id: 4,
    name: "Teclado Flow RGB",
    price: 199,
    category: "Accesorios",
    description: "Respuesta tactil comoda con iluminacion configurable.",
  },
];

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    );
  };

  const updateQuantity = (productId, nextQuantity) => {
    if (nextQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity: nextQuantity } : item,
      ),
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }

  return context;
}
