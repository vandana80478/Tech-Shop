import { createSlice } from "@reduxjs/toolkit";

const MAX_QTY = 5;

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart(state, action) {
      const itemIndex = state.findIndex(
        item => item.id === action.payload.id
      );

      if (itemIndex >= 0) {
        if (state[itemIndex].quantity < MAX_QTY) {
          state[itemIndex].quantity += 1;
        }
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },

    removeFromCart(state, action) {
      return state.filter(item => item.id !== action.payload);
    },

    increment(state, action) {
      const item = state.find(item => item.id === action.payload);
      if (item && item.quantity < MAX_QTY) {
        item.quantity += 1;
      }
    },

    decrement(state, action) {
      const item = state.find(item => item.id === action.payload);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          return state.filter(i => i.id !== action.payload);
        }
      }
    },
  },
});

export const { addToCart, removeFromCart, increment, decrement } =
  cartSlice.actions;

export default cartSlice.reducer;
