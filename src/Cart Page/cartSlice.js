import { createSlice } from "@reduxjs/toolkit";

const MAX_QTY = 5;

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart(state, action) {
      const index = state.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        if (state[index].quantity < MAX_QTY) {
          state[index].quantity += 1;
        }
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },

    removeFromCart(state, action) {
      const index = state.findIndex(
        (item) => item.id === action.payload
      );
      if (index !== -1) state.splice(index, 1);
    },

    increment(state, action) {
      const item = state.find(
        (item) => item.id === action.payload
      );
      if (item && item.quantity < MAX_QTY) {
        item.quantity += 1;
      }
    },

    decrement(state, action) {
      const index = state.findIndex(
        (item) => item.id === action.payload
      );

      if (index === -1) return;

      if (state[index].quantity > 1) {
        state[index].quantity -= 1;
      } else {
        state.splice(index, 1);
      }
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increment,
  decrement,
} = cartSlice.actions;

export default cartSlice.reducer;
