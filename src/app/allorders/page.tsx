"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  Calendar,
  PackageSearch,
  MapPin,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Clock,
  ReceiptText,
  TrendingUp,
  Phone,
  Building2,
  BookOpen,
} from "lucide-react";
import { getUserOrdersAction } from "./orders.action";
import { Button } from "@/src/components/ui/button";

export default function AllOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedOrders, setExpandedOrders] = useState<Record<string, boolean>>(
    {},
  );

  useEffect(() => {
    async function fetchMyOrders() {
      try {
        const res = await getUserOrdersAction();
        if (res.status === "success" && Array.isArray(res.data)) {
          // Sort explicitly by createdAt desc logic if needed, but Route API usually returns newest first over IDs
          setOrders(res.data.reverse()); // Just in case, usually new orders are at the end of the array globally
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchMyOrders();
  }, []);

  const toggleOrder = (orderId: string) => {
    setExpandedOrders((prev) => ({
      ...prev,
      [orderId]: !prev[orderId],
    }));
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "Unknown date";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 pb-24">
      <div className="container max-w-5xl mx-auto px-4 md:px-6">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-400 font-medium mb-8 flex items-center space-x-2">
          <Link href="/" className="hover:text-green-600 transition">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-bold">My Orders</span>
        </div>

        {/* Header section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-gray-200 gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-200">
              <ShoppingBag className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-[#1E293B]">
                My Orders
              </h1>
              <p className="text-gray-500 font-medium mt-1">
                Track and manage your {orders.length} orders
              </p>
            </div>
          </div>
          <Link href="/shop">
            <Button
              variant="ghost"
              className="text-green-600 hover:text-green-700 hover:bg-green-50 font-bold transition flex items-center space-x-2 h-10 px-4 rounded-xl"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Continue Shopping</span>
            </Button>
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <PackageSearch className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              No orders found
            </h2>
            <p className="text-gray-500 max-w-sm mb-6">
              Looks like you haven't placed an order yet.
            </p>
            <Link href="/shop">
              <Button className="bg-green-600 hover:bg-green-700 text-white font-bold h-12 px-8 rounded-xl shadow-lg shadow-green-100">
                Start Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order: any, index: number) => {
              const orderIdStr = order.id?.toString() || order._id?.toString();
              const isExpanded = !!expandedOrders[orderIdStr];

              const isProcessing = !order.isPaid && !order.isDelivered; // Simplified logical assumption based on mockup "Processing"
              const statusColor = order.isDelivered
                ? "text-green-700 bg-green-100"
                : isProcessing
                  ? "text-amber-700 bg-amber-100"
                  : "text-blue-700 bg-blue-100";
              const StatusIcon = order.isDelivered
                ? CheckCircle2
                : isProcessing
                  ? Clock
                  : TrendingUp;
              const statusText = order.isDelivered
                ? "Delivered"
                : isProcessing
                  ? "Processing"
                  : "On the way";

              // Calculate total items explicitly
              const totalItems =
                order.cartItems?.reduce(
                  (acc: number, item: any) => acc + item.count,
                  0,
                ) || 0;
              const firstItemImg = order.cartItems?.[0]?.product?.imageCover;

              return (
                <div
                  key={order._id || index}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300"
                >
                  {/* Card Header (Always visible) */}
                  <div className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex flex-1 items-start gap-5">
                      {/* Left Image Bubble */}
                      <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 flex-shrink-0 p-2 relative">
                        {firstItemImg ? (
                          <img
                            src={firstItemImg}
                            alt="Order Item"
                            className="w-full h-full object-contain mix-blend-multiply"
                          />
                        ) : (
                          <PackageSearch className="w-8 h-8 text-gray-300" />
                        )}
                        {/* Badge Count Overlay mimicking the mockup */}
                        {totalItems > 1 && (
                          <div className="absolute -top-2 -left-2 bg-[#1E293B] text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-md">
                            +{totalItems - 1}
                          </div>
                        )}
                      </div>

                      {/* Main Info */}
                      <div className="space-y-2">
                        <div
                          className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${statusColor}`}
                        >
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusText}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400 font-bold text-lg">
                            #
                          </span>
                          <h3 className="text-xl font-extrabold text-[#1E293B]">
                            {order.id}
                          </h3>
                        </div>

                        <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 font-medium">
                          <div className="flex items-center">
                            <Calendar className="w-3.5 h-3.5 mr-1" />
                            {formatDate(order.createdAt)}
                          </div>
                          <div className="w-1 h-1 bg-gray-300 rounded-full" />
                          <div className="flex items-center">
                            <BookOpen className="w-3.5 h-3.5 mr-1" />
                            {totalItems} Item{totalItems !== 1 && "s"}
                          </div>
                          {order.shippingAddress?.city && (
                            <>
                              <div className="w-1 h-1 bg-gray-300 rounded-full" />
                              <div className="flex items-center">
                                <MapPin className="w-3.5 h-3.5 mr-1" />
                                {order.shippingAddress.city}
                              </div>
                            </>
                          )}
                        </div>

                        <div className="text-2xl font-extrabold text-[#1E293B] mt-1 pt-1 flex items-baseline gap-1">
                          {order.totalOrderPrice}{" "}
                          <span className="text-xs text-gray-400 font-bold uppercase">
                            EGP
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end md:self-center w-full md:w-auto">
                      <Button
                        onClick={() => toggleOrder(orderIdStr)}
                        variant={isExpanded ? "default" : "secondary"}
                        className={`flex-1 md:flex-none h-10 rounded-xl font-bold transition-all ${
                          isExpanded
                            ? "bg-green-600 hover:bg-green-700 text-white shadow-md shadow-green-100"
                            : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                        }`}
                      >
                        {isExpanded ? "Hide" : "Details"}
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 ml-1" />
                        ) : (
                          <ChevronDown className="w-4 h-4 ml-1" />
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-10 w-10 rounded-xl border-gray-200 hover:bg-gray-50 flex-shrink-0"
                      >
                        <ReceiptText className="w-4 h-4 text-gray-500" />
                      </Button>
                    </div>
                  </div>

                  {/* Expanded Section */}
                  {isExpanded && (
                    <div className="border-t border-gray-100 bg-gray-50/30 p-5 md:p-6 space-y-6 animate-in slide-in-from-top-4 duration-300">
                      {/* Order Items */}
                      <div className="space-y-4">
                        <h4 className="flex items-center text-xs font-bold text-gray-500 uppercase tracking-widest bg-gray-100 w-max px-3 py-1 rounded-full mb-4">
                          <BookOpen className="w-3.5 h-3.5 mr-1.5" />
                          Order Items
                        </h4>

                        <div className="space-y-3 bg-white border border-gray-100 rounded-xl p-4">
                          {order.cartItems?.map((item: any, idx: number) => (
                            <div
                              key={idx}
                              className={`flex items-center justify-between py-2 ${idx !== order.cartItems.length - 1 ? "border-b border-gray-50" : ""}`}
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-50 rounded-lg p-1 border border-gray-100">
                                  <img
                                    src={item.product?.imageCover}
                                    alt={item.product?.title}
                                    className="w-full h-full object-contain mix-blend-multiply"
                                  />
                                </div>
                                <div>
                                  <h5 className="font-bold text-[#1E293B] text-[15px]">
                                    {item.product?.title}
                                  </h5>
                                  <p className="text-xs text-gray-500 font-medium mt-0.5">
                                    {item.count} × {item.price} EGP
                                  </p>
                                </div>
                              </div>
                              <div className="text-base font-bold text-[#1E293B] whitespace-nowrap text-right">
                                <span className="block">
                                  {item.price * item.count}
                                </span>
                                <span className="text-[10px] text-gray-400 font-bold uppercase block mt-px">
                                  EGP
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Layout - Two Columns */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                        {/* Delivery Info */}
                        <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                          <h4 className="flex items-center text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 w-max px-3 py-1 rounded-full mb-4">
                            <MapPin className="w-3.5 h-3.5 mr-1.5" />
                            Delivery Address
                          </h4>
                          {order.shippingAddress ? (
                            <div className="space-y-2">
                              <h5 className="font-bold text-[#1E293B] text-[15px]">
                                {order.shippingAddress.city}
                              </h5>
                              <p className="text-sm text-gray-600 font-medium leading-relaxed">
                                {order.shippingAddress.city} ,{" "}
                                {order.shippingAddress.details}
                              </p>
                              <div className="flex items-center pt-2 text-sm text-gray-500 font-medium border-t border-gray-50 mt-3 pt-3">
                                <Phone className="w-4 h-4 mr-2 text-gray-400" />
                                {order.shippingAddress.phone}
                              </div>
                            </div>
                          ) : (
                            <p className="text-sm text-gray-500 font-medium">
                              No particular shipping address stored for this
                              localized receipt.
                            </p>
                          )}
                        </div>

                        {/* Order Summary Form */}
                        <div className="bg-[#FEF9C3] border border-[#FEF08A] rounded-2xl p-5 shadow-sm">
                          <h4 className="flex items-center text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-100/50 w-max px-3 py-1 rounded-full mb-4">
                            <ReceiptText className="w-3.5 h-3.5 mr-1.5" />
                            Order Summary
                          </h4>

                          <div className="space-y-3 pt-1">
                            <div className="flex justify-between items-center text-[13px] font-medium text-amber-900/70">
                              <span>Subtotal</span>
                              <span className="font-bold">
                                {order.totalOrderPrice} EGP
                              </span>
                            </div>
                            <div className="flex justify-between items-center text-[13px] font-medium text-amber-900/70">
                              <span>Shipping</span>
                              <span className="font-bold">Free</span>
                            </div>
                            <div className="h-px bg-amber-200/50 my-3" />
                            <div className="flex justify-between items-baseline pt-1">
                              <span className="text-sm font-extrabold text-amber-900">
                                Total
                              </span>
                              <div className="text-right">
                                <span className="text-xl font-black text-amber-900 leading-none">
                                  {order.totalOrderPrice}{" "}
                                  <span className="text-xs uppercase">EGP</span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
