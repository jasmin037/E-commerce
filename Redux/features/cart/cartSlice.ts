import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartState {
  cartCount: number;
}

const initialState: CartState = {
  cartCount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCartCount: (state, action: PayloadAction<number>) => {
      state.cartCount = action.payload;
      if (typeof window !== "undefined") {
        localStorage.setItem("cartCount", action.payload.toString());
      }
    },
    clearCart: (state) => {
      state.cartCount = 0;
      if (typeof window !== "undefined") {
        localStorage.removeItem("cartCount");
      }
    },
  },
});

export const { setCartCount, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
