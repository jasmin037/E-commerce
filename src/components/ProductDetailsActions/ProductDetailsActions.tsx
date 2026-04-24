"use client";

import React, { useState } from "react";
import { ShoppingCart, Zap } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { AddProductToCartSec } from "@/src/components/AddProductToCart/AddProductToCart.action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setCartCount } from "@/Redux/features/cart/cartSlice";

interface ProductDetailsActionsProps {
  productId: string;
}

export default function ProductDetailsActions({
  productId,
}: ProductDetailsActionsProps) {
  const router = useRouter();
  const dispatch = useDispatch();
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);

  async function handleAddToCart() {
    setIsAddingToCart(true);
    try {
      const res = await AddProductToCartSec({ productId });
      if (res.status === "success") {
        dispatch(setCartCount(res.numOfCartItems));
        toast.success(res.message || "Product added to cart!");
      } else {
        toast.error(res.message || "Failed to add to cart");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsAddingToCart(false);
    }
  }

  async function handleBuyNow() {
    setIsBuyingNow(true);
    try {
      const res = await AddProductToCartSec({ productId });
      if (res.status === "success") {
        dispatch(setCartCount(res.numOfCartItems));
        toast.success("Ready for checkout!");
        router.push("/checkout");
      } else {
        toast.error(res.message || "Failed to initiate purchase");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsBuyingNow(false);
    }
  }

  return (
    <div className="flex w-full gap-4">
      <Button
        className="flex-1 h-12 bg-green-600 hover:bg-green-700 text-white"
        onClick={handleAddToCart}
        disabled={isAddingToCart || isBuyingNow}
      >
        {isAddingToCart ? (
          <span className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Adding...
          </span>
        ) : (
          <>
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add to Cart
          </>
        )}
      </Button>

      <Button
        className="flex-1 h-12 bg-black hover:bg-black/90 text-white"
        onClick={handleBuyNow}
        disabled={isAddingToCart || isBuyingNow}
      >
        {isBuyingNow ? (
          <span className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Processing...
          </span>
        ) : (
          <>
            <Zap className="mr-2 h-4 w-4" />
            Buy Now
          </>
        )}
      </Button>
    </div>
  );
}
