import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface WishlistState {
  wishlistCount: number;
}

const initialState: WishlistState = {
  wishlistCount: 0,
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    setWishlistCount: (state, action: PayloadAction<number>) => {
      state.wishlistCount = action.payload;
       if (typeof window !== "undefined") {
        localStorage.setItem("wishlistCount", action.payload.toString());
      }
    },
    clearWishlist: (state) => {
      state.wishlistCount = 0;
       if (typeof window !== "undefined") {
        localStorage.removeItem("wishlistCount");
      }
    },
  },
});

export const { setWishlistCount, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
