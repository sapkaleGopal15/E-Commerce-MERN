export const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.find((i) => i.product === action.payload.product);
      if (existing) {
        return state.map((i) =>
          i.product === action.payload.product
            ? { ...i, quantity: i.quantity + (action.payload.quantity || 1) }
            : i
        );
      }
      return [...state, { ...action.payload, quantity: action.payload.quantity || 1 }];
    }
    case 'REMOVE_FROM_CART':
      return state.filter((i) => i.product !== action.payload);
    case 'UPDATE_QUANTITY':
      return state.map((i) =>
        i.product === action.payload.id ? { ...i, quantity: action.payload.quantity } : i
      );
    case 'CLEAR_CART':
      return [];
    default:
      return state;
  }
};
