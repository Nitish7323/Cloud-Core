import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: [],
  },

  reducers: {
    addItem: (state, action) => {
      const product = action.payload;

      const existingItem = state.items.find(
        (item) =>
          item.id === product.id &&
          item.category === product.category &&
          item.billing === product.billing
      );

      if (existingItem) {
        existingItem.quantity += 1;

        existingItem.selectedPrice =
          product.selectedPrice ?? existingItem.selectedPrice;

        existingItem.specifications =
          product.specifications ?? existingItem.specifications;

        return;
      }

      state.items.push({
        ...product,

        quantity: product.quantity ?? 1,

        cartId: Date.now() + Math.random(),
      });
    },

    increaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.cartId === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.cartId === action.payload
      );

      if (!item) return;

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items.filter(
          (item) => item.cartId !== action.payload
        );
      }
    },

    removeItem: (state, action) => {
      state.items = state.items.filter(
        (item) => item.cartId !== action.payload
      );
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addItem,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
 clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;