import { createContext, useContext, useReducer, useEffect } from 'react';
import { cartReducer } from './reducer';

const ProductContext = createContext(null);

const cartFromStorage = () => {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch {
    return [];
  }
};

export const ProductProvider = ({ children }) => {
  const [cart, dispatchCart] = useReducer(cartReducer, [], () => cartFromStorage());

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    dispatchCart({
      type: 'ADD_TO_CART',
      payload: {
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity,
      },
    });
  };

  const removeFromCart = (productId) => {
    dispatchCart({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const updateQuantity = (productId, quantity) => {
    dispatchCart({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
  };

  const clearCart = () => dispatchCart({ type: 'CLEAR_CART' });

  return (
    <ProductContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProduct must be used within ProductProvider');
  return ctx;
};
