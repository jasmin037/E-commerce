import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { getCartItems } from "@/src/components/AddProductToCart/AddProductToCart.action";
import {
  getUserAddresses,
  addAddressAction,
  AddressData,
} from "@/src/app/account/address.action";
import {
  createCashOrderAction,
  createOnlineOrderAction,
  ShippingAddress,
} from "@/src/components/Checkout/Checkout.action";

interface CheckoutState {
  cartItems: any[];
  cartTotal: number;
  cartId: string | null;
  isLoading: boolean;
  isSubmitting: boolean;
  paymentMethod: "cash" | "online";
  addressType: "saved" | "new";
  savedAddresses: (AddressData & { _id?: string })[];
  selectedAddressIndex: number;
  isSavingAddress: boolean;
  saveNewAddressChecked: boolean;
  addressName: string;
  city: string;
  street: string;
  phone: string;
  phoneError: string;
  error: string | null;
}

const initialState: CheckoutState = {
  cartItems: [],
  cartTotal: 0,
  cartId: null,
  isLoading: true,
  isSubmitting: false,
  paymentMethod: "cash",
  addressType: "new",
  savedAddresses: [],
  selectedAddressIndex: 0,
  isSavingAddress: false,
  saveNewAddressChecked: false,
  addressName: "",
  city: "",
  street: "",
  phone: "",
  phoneError: "",
  error: null,
};

export const fetchCheckoutData = createAsyncThunk(
  "checkout/fetchData",
  async (_, { rejectWithValue }) => {
    try {
      const [cartRes, addressesRes] = await Promise.all([
        getCartItems(),
        getUserAddresses(),
      ]);

      return {
        cart: cartRes,
        addresses: addressesRes.data || [],
      };
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch checkout data");
    }
  },
);

export const saveAddressAndRefetch = createAsyncThunk(
  "checkout/saveAddress",
  async (address: AddressData, { rejectWithValue }) => {
    try {
      const res = await addAddressAction(address);
      if (res.status === "success") {
        const addressesRes = await getUserAddresses();
        return addressesRes.data || [];
      }
      return rejectWithValue(res.message);
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to save address");
    }
  },
);

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    setPaymentMethod: (state, action: PayloadAction<"cash" | "online">) => {
      state.paymentMethod = action.payload;
    },
    setAddressType: (state, action: PayloadAction<"saved" | "new">) => {
      state.addressType = action.payload;
    },
    setSelectedAddressIndex: (state, action: PayloadAction<number>) => {
      state.selectedAddressIndex = action.payload;
    },
    setSaveNewAddressChecked: (state, action: PayloadAction<boolean>) => {
      state.saveNewAddressChecked = action.payload;
    },
    setAddressField: (
      state,
      action: PayloadAction<{ field: keyof CheckoutState; value: any }>,
    ) => {
      const { field, value } = action.payload;
      (state as any)[field] = value;
    },
    setPhoneError: (state, action: PayloadAction<string>) => {
      state.phoneError = action.payload;
    },
    setIsSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload;
    },
    resetCheckout: (state) => {
      return { ...initialState, isLoading: false };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCheckoutData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCheckoutData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.cartItems = action.payload.cart.products || [];
        state.cartTotal = action.payload.cart.totalCartPrice || 0;
        state.cartId = action.payload.cart.cartId || null;
        state.savedAddresses = action.payload.addresses;
        if (action.payload.addresses.length > 0) {
          state.addressType = "saved";
        } else {
          state.addressType = "new";
        }
      })
      .addCase(fetchCheckoutData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(saveAddressAndRefetch.pending, (state) => {
        state.isSavingAddress = true;
      })
      .addCase(saveAddressAndRefetch.fulfilled, (state, action) => {
        state.isSavingAddress = false;
        state.savedAddresses = action.payload;
      })
      .addCase(saveAddressAndRefetch.rejected, (state) => {
        state.isSavingAddress = false;
      });
  },
});

export const {
  setPaymentMethod,
  setAddressType,
  setSelectedAddressIndex,
  setSaveNewAddressChecked,
  setAddressField,
  setPhoneError,
  setIsSubmitting,
  resetCheckout,
} = checkoutSlice.actions;

export default checkoutSlice.reducer;
