"use client";

import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import { AddProductToCartSec } from "./AddProductToCart.action";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { setCartCount } from "@/Redux/features/cart/cartSlice";
import React from "react";

export default function AddProductToCart({ id }: { id: string }) {
  const dispatch = useDispatch();
  async function handleAddToCart() {
    toast.promise(AddProductToCartSec({ productId: id }), {
      loading: "Adding to cart...",
      success: function ({
        status,
        message,
        numOfCartItems,
        cardId,
        totalCartPrice,
        products,
      }) {
        dispatch(setCartCount(numOfCartItems));
        return message;
      },
      error: "Failed to add to cart",
    });
  }
  return (
    <div className="flex gap-2">
      <Button
        size="icon"
        className="h-10 w-10 rounded-full bg-[#00BC7D] text-white hover:bg-[#009966] transition-transform active:scale-95"
        onClick={handleAddToCart}
      >
        <Plus className="h-5 w-5" />
      </Button>
    </div>
  );
}
