"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Home,
  MapPin,
  Phone,
  Building2,
  Plus,
  Info,
  CreditCard,
  Banknote,
  ShieldCheck,
  CheckCircle2,
  Circle,
  Lock,
  Truck,
  RefreshCcw,
  Receipt,
  Package,
} from "lucide-react";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import {
  createCashOrderAction,
  createOnlineOrderAction,
} from "@/src/components/Checkout/Checkout.action";
import {
  addAddressAction,
} from "@/src/app/account/address.action";
import { useAppDispatch, useAppSelector } from "@/Redux/store/hooks";
import {
  fetchCheckoutData,
  setAddressField,
  setAddressType,
  setPaymentMethod,
  setPhoneError,
  setSelectedAddressIndex,
  setSaveNewAddressChecked,
  setIsSubmitting,
  saveAddressAndRefetch,
} from "@/Redux/features/checkout/checkoutSlice";
import { setCartCount } from "@/Redux/features/cart/cartSlice";

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const {
    cartItems,
    cartTotal,
    cartId,
    isLoading,
    isSubmitting,
    paymentMethod,
    addressType,
    savedAddresses,
    selectedAddressIndex,
    saveNewAddressChecked,
    addressName,
    city,
    street,
    phone,
    phoneError,
  } = useAppSelector((state) => state.checkout);

  useEffect(() => {
    dispatch(fetchCheckoutData());
  }, [dispatch]);

  const validatePhone = (value: string) => {
    const regex = /^01[0125][0-9]{8}$/;
    if (!value) {
      dispatch(setPhoneError("Phone number is required"));
      return false;
    }
    if (!regex.test(value)) {
      dispatch(
        setPhoneError(
          "Please enter a valid Egyptian phone number (e.g., 01xxxxxxxxx)",
        ),
      );
      return false;
    }
    dispatch(setPhoneError(""));
    return true;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setAddressField({ field: "phone", value: e.target.value }));
    if (phoneError) validatePhone(e.target.value);
  };

  const handlePlaceOrder = async () => {
    const selectedSavedAddr = savedAddresses[selectedAddressIndex];
    const finalCity =
      addressType === "saved" && selectedSavedAddr
        ? selectedSavedAddr.city
        : city;
    const finalStreet =
      addressType === "saved" && selectedSavedAddr
        ? selectedSavedAddr.details
        : street;
    const finalPhone =
      addressType === "saved" && selectedSavedAddr
        ? selectedSavedAddr.phone
        : phone;

    if (
      addressType === "new" ||
      (addressType === "saved" && !selectedSavedAddr)
    ) {
      if (!city || !street) {
        alert("Please fill in all address fields.");
        return;
      }
      if (!validatePhone(phone)) {
        return;
      }

      if (saveNewAddressChecked) {
        dispatch(
          saveAddressAndRefetch({
            name: addressName || city,
            city,
            details: street,
            phone,
          }),
        );
      }
    }

    if (!cartId) {
      alert("Cart is empty or not loaded properly.");
      return;
    }

    dispatch(setIsSubmitting(true));
    const shippingAddress = {
      details: finalStreet,
      phone: finalPhone,
      city: finalCity,
    };

    if (paymentMethod === "cash") {
      const res = await createCashOrderAction(cartId, shippingAddress);
      if (res.status === "success") {
        dispatch(setCartCount(0));
        router.push("/cart");
        window.location.href = "/";
      } else {
        alert(res.message);
      }
    } else {
      const redirectUrl = window.location.origin;
      const res = await createOnlineOrderAction(
        cartId,
        shippingAddress,
        redirectUrl,
      );
      if (res.sessionUrl) {
        window.location.href = res.sessionUrl;
      } else {
        alert(res.message || "Failed to initialize Stripe checkout.");
      }
    }
    dispatch(setIsSubmitting(false));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pb-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 pb-24">
      <div className="container max-w-6xl mx-auto px-4 md:px-6">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-400 font-medium mb-8 flex items-center space-x-2">
          <Link href="/" className="hover:text-green-600 transition">
            Home
          </Link>
          <span>/</span>
          <Link href="/cart" className="hover:text-green-600 transition">
            Cart
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-bold">Checkout</span>
        </div>

        {/* Header section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-gray-200 gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-200">
              <Receipt className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-[#1E293B]">
                Complete Your Order
              </h1>
              <p className="text-gray-500 font-medium mt-1">
                Review your items and complete your purchase
              </p>
            </div>
          </div>
          <Link href="/cart">
            <Button
              variant="ghost"
              className="text-green-600 hover:text-green-700 hover:bg-green-50 font-bold transition flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Cart
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column (Forms) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Address Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-[#16A34A] px-6 py-4 flex items-center space-x-3">
                <Home className="w-5 h-5 text-white" />
                <h2 className="text-lg font-bold text-white">
                  Shipping Address
                </h2>
                <span className="text-green-100 text-sm font-medium ml-2">
                  Where should we deliver your order?
                </span>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                {/* Saved Addresses Block */}
                <div className="space-y-4">
                  <h3 className="flex items-center text-sm font-bold text-[#1E293B] uppercase tracking-wider">
                    <MapPin className="w-4 h-4 text-green-600 mr-2" />
                    Saved Addresses
                  </h3>
                  <p className="text-sm text-gray-500 font-medium">
                    Select a saved address or enter a new one below
                  </p>

                  {/* Saved Address Items */}
                  {savedAddresses.length > 0 ? (
                    savedAddresses.map((addr, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          dispatch(setAddressType("saved"));
                          dispatch(setSelectedAddressIndex(idx));
                        }}
                        className={`border-2 rounded-xl p-5 cursor-pointer transition-all ${
                          addressType === "saved" &&
                          selectedAddressIndex === idx
                            ? "border-green-600 bg-green-50/50"
                            : "border-gray-200 hover:border-green-300"
                        }`}
                      >
                        <div className="flex items-start space-x-4">
                          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-1">
                            <MapPin
                              className={`w-5 h-5 ${addressType === "saved" && selectedAddressIndex === idx ? "text-green-600" : "text-gray-400"}`}
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-[#1E293B] text-lg">
                              {addr.name || addr.city}
                            </h4>
                            <p className="text-gray-500 font-medium text-sm mt-1">
                              {addr.details}
                            </p>
                            <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500 font-medium">
                              <span className="flex items-center space-x-1.5">
                                <Phone className="w-4 h-4" />{" "}
                                <span>{addr.phone}</span>
                              </span>
                              <span className="flex items-center space-x-1.5">
                                <Building2 className="w-4 h-4" />{" "}
                                <span>{addr.city}</span>
                              </span>
                            </div>
                          </div>
                          {addressType === "saved" &&
                            selectedAddressIndex === idx && (
                              <div className="mt-1">
                                <CheckCircle2 className="w-6 h-6 text-green-600" />
                              </div>
                            )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-sm border border-gray-100 bg-gray-50 p-4 rounded-xl">
                      You don't have any saved addresses yet.
                    </p>
                  )}

                  {/* Use Different Address Button */}
                  <div
                    onClick={() => dispatch(setAddressType("new"))}
                    className={`border-2 border-dashed rounded-xl p-4 cursor-pointer transition-all flex items-center space-x-4 ${
                      addressType === "new"
                        ? "border-green-500 bg-green-50/30"
                        : "border-green-300 hover:bg-green-50/50"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        addressType === "new"
                          ? "bg-green-600 text-white"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      <Plus className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-green-700 text-[15px]">
                        Use a different address
                      </h4>
                      <p className="text-green-600/80 font-medium text-xs mt-0.5">
                        Enter a new shipping address manually
                      </p>
                    </div>
                  </div>
                </div>

                {/* New Address Form */}
                {addressType === "new" && (
                  <div className="pt-4 border-t border-gray-100 space-y-6 animate-in fade-in zoom-in-95 duration-300">
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start space-x-3">
                      <Info className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <h5 className="text-sm font-bold text-blue-800">
                          Delivery Information
                        </h5>
                        <p className="text-xs font-medium text-blue-600/90 mt-1">
                          Please ensure your address is accurate for smooth
                          delivery
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-[#1E293B]">
                          Address Label{" "}
                          <span className="text-gray-400 font-normal text-xs">
                            (optional)
                          </span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <Home className="w-5 h-5 text-gray-400" />
                          </div>
                          <Input
                            value={addressName}
                            onChange={(e) =>
                              dispatch(
                                setAddressField({
                                  field: "addressName",
                                  value: e.target.value,
                                }),
                              )
                            }
                            placeholder="e.g. Home, Work"
                            className="pl-11 h-12 bg-gray-50 border-gray-200 focus-visible:ring-green-500 rounded-xl font-medium"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-[#1E293B]">
                          City <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <Building2 className="w-5 h-5 text-gray-400" />
                          </div>
                          <Input
                            value={city}
                            onChange={(e) =>
                              dispatch(
                                setAddressField({
                                  field: "city",
                                  value: e.target.value,
                                }),
                              )
                            }
                            placeholder="e.g. Cairo, Alexandria, Giza"
                            className="pl-11 h-12 bg-gray-50 border-gray-200 focus-visible:ring-green-500 rounded-xl font-medium"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-[#1E293B]">
                          Street Address <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 top-3.5 pointer-events-none">
                            <MapPin className="w-5 h-5 text-gray-400" />
                          </div>
                          <textarea
                            value={street}
                            onChange={(e) =>
                              dispatch(
                                setAddressField({
                                  field: "street",
                                  value: e.target.value,
                                }),
                              )
                            }
                            placeholder="Street name, building number, floor, apartment..."
                            className="w-full pl-11 py-3.5 min-h-[100px] bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent rounded-xl font-medium text-sm resize-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-[#1E293B]">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <Phone
                              className={`w-5 h-5 ${phoneError ? "text-red-400" : "text-gray-400"}`}
                            />
                          </div>
                          <Input
                            value={phone}
                            onChange={handlePhoneChange}
                            onBlur={() => validatePhone(phone)}
                            placeholder="01xxxxxxxxx"
                            className={`pl-11 pr-32 h-12 bg-gray-50 border-gray-200 focus-visible:ring-green-500 rounded-xl font-medium ${phoneError ? "border-red-400 focus-visible:ring-red-500" : ""}`}
                          />
                          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                              Egyptian numbers only
                            </span>
                          </div>
                        </div>
                        {phoneError && (
                          <p className="text-red-500 text-sm font-medium pl-1">
                            {phoneError}
                          </p>
                        )}
                      </div>

                      {/* Save address checkbox */}
                      <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                          <input
                            type="checkbox"
                            id="save-address-checkout"
                            checked={saveNewAddressChecked}
                            onChange={(e) =>
                              dispatch(setSaveNewAddressChecked(e.target.checked))
                            }
                            className="w-4 h-4 accent-green-600 cursor-pointer"
                          />
                        <label
                          htmlFor="save-address-checkout"
                          className="text-sm font-semibold text-gray-700 cursor-pointer select-none"
                        >
                          Save this address to my profile
                        </label>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Method Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-[#16A34A] px-6 py-4 flex items-center space-x-3">
                <CreditCard className="w-5 h-5 text-white" />
                <h2 className="text-lg font-bold text-white">Payment Method</h2>
                <span className="text-green-100 text-sm font-medium ml-2">
                  Choose how you'd like to pay
                </span>
              </div>

              <div className="p-6 md:p-8 space-y-4">
                {/* Cash on Delivery */}
                <div
                  onClick={() => dispatch(setPaymentMethod("cash"))}
                  className={`border-2 rounded-xl p-5 cursor-pointer transition-all flex items-center space-x-4 ${
                    paymentMethod === "cash"
                      ? "border-green-500 bg-green-50/40 shadow-sm shadow-green-100"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0 text-white shadow-inner">
                    <Banknote className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[#1E293B] text-lg">
                      Cash on Delivery
                    </h4>
                    <p className="text-gray-500 font-medium text-sm mt-0.5">
                      Pay when your order arrives at your doorstep
                    </p>
                  </div>
                  <div>
                    {paymentMethod === "cash" ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-300" />
                    )}
                  </div>
                </div>

                {/* Pay Online */}
                <div
                  onClick={() => dispatch(setPaymentMethod("online"))}
                  className={`border-2 rounded-xl p-5 cursor-pointer transition-all flex items-center space-x-4 ${
                    paymentMethod === "online"
                      ? "border-green-500 bg-green-50/40 shadow-sm shadow-green-100"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0 text-gray-500 border border-gray-200">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[#1E293B] text-lg">
                      Pay Online
                    </h4>
                    <p className="text-gray-500 font-medium text-sm mt-0.5">
                      Secure payment with Credit/Debit Card via Stripe
                    </p>
                    <div className="flex items-center space-x-2 mt-2">
                      <div className="w-8 h-5 bg-blue-600 rounded text-[8px] text-white flex items-center justify-center font-bold px-1 italic">
                        VISA
                      </div>
                      <div className="flex w-8 h-5 bg-gray-900 rounded items-center justify-center relative overflow-hidden">
                        <div className="w-3 h-3 rounded-full bg-red-500 absolute left-1"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400 absolute right-1 opacity-90"></div>
                      </div>
                      <div className="w-8 h-5 bg-[#00AEEF] rounded flex flex-col justify-center items-center overflow-hidden">
                        <span className="text-[6px] text-white font-bold leading-none tracking-tighter">
                          Pay
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    {paymentMethod === "online" ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-300" />
                    )}
                  </div>
                </div>

                {/* Security Alert */}
                <div className="mt-6 bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-4 flex items-center space-x-4">
                  <ShieldCheck className="w-8 h-8 text-green-600 flex-shrink-0" />
                  <div>
                    <h5 className="text-sm font-bold text-green-800">
                      Secure & Encrypted
                    </h5>
                    <p className="text-xs font-medium text-green-700 mt-0.5">
                      Your payment info is protected with 256-bit SSL encryption
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Order Summary) */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
              <div className="bg-[#16A34A] px-6 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Lock className="w-5 h-5 text-white" />
                  <h2 className="text-lg font-bold text-white">
                    Order Summary
                  </h2>
                </div>
                <span className="bg-white text-green-700 text-xs font-bold px-2.5 py-1 rounded-full">
                  {cartItems?.length || 0} Items
                </span>
              </div>

              <div className="p-6">
                {/* Cart Items List */}
                <div className="space-y-4 max-h-[320px] overflow-y-auto pr-2 custom-scrollbar">
                  {cartItems?.map((item: any, idx: number) => (
                    <div
                      key={idx}
                      className="flex items-center space-x-4 bg-gray-50 rounded-xl p-3 border border-gray-100"
                    >
                      <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center p-1.5 flex-shrink-0 border border-gray-100">
                        <img
                          src={item.product?.imageCover}
                          alt={item.product?.title}
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-[#1E293B] truncate">
                          {item.product?.title}
                        </h4>
                        <p className="text-xs text-gray-500 font-medium mt-0.5">
                          {item.count} × {item.price} EGP
                        </p>
                      </div>
                      <div className="text-sm font-bold text-[#1E293B]">
                        {item.price * item.count}
                      </div>
                    </div>
                  ))}
                  {(!cartItems || cartItems.length === 0) && (
                    <p className="text-sm text-center text-gray-500 font-medium py-6">
                      Your cart is empty.
                    </p>
                  )}
                </div>

                <div className="h-px bg-gray-100 my-6" />

                {/* Price Calculations */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center text-sm font-medium text-gray-500">
                    <span>Subtotal</span>
                    <span className="text-[#1E293B] font-bold">
                      {cartTotal} EGP
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-medium text-gray-500">
                    <span className="flex items-center">
                      <Truck className="w-4 h-4 mr-2" /> Shipping
                    </span>
                    <span className="text-green-600 font-bold uppercase tracking-wider text-xs">
                      FREE
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-end mb-8 pt-6 border-t border-gray-100">
                  <span className="text-lg font-bold text-[#1E293B]">
                    Total
                  </span>
                  <div className="text-right">
                    <span className="text-3xl font-extrabold text-[#16A34A] block leading-none">
                      {cartTotal} <span className="text-base">EGP</span>
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting || cartItems?.length === 0}
                  className="w-full bg-[#16A34A] hover:bg-green-700 text-white h-14 rounded-xl text-lg font-bold shadow-lg shadow-green-100 transition-all active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing securely...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <Lock className="w-5 h-5 mr-2" />
                      Place Order
                    </span>
                  )}
                </Button>

                {/* Trust badges footer */}
                <div className="mt-6 flex items-center justify-center space-x-6">
                  <div className="flex items-center space-x-1 hover:opacity-80 transition cursor-help">
                    <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Secure
                    </span>
                  </div>
                  <div className="flex items-center space-x-1 hover:opacity-80 transition cursor-help">
                    <Package className="w-3.5 h-3.5 text-blue-600" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Fast Delivery
                    </span>
                  </div>
                  <div className="flex items-center space-x-1 hover:opacity-80 transition cursor-help">
                    <RefreshCcw className="w-3.5 h-3.5 text-orange-500" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      Easy Returns
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom styles for thinner scrollbar in checkout items list */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
      `,
        }}
      />
    </div>
  );
}
