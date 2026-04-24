"use client";

import { Heart } from "lucide-react";
import { Button } from "../ui/button";
import { AddProductToWishlistSec } from "./AddToWishlist.action";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { setWishlistCount } from "@/Redux/features/wishlist/wishlistSlice";
import React from "react";

export default function AddToWishlist({
  id,
  variant = "full",
}: {
  id: string;
  variant?: "full" | "icon";
}) {
  const [isLoading, setIsLoading] = React.useState(false);
  const dispatch = useDispatch();

  async function handleAddToWishlist(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setIsLoading(true);
    toast.promise(AddProductToWishlistSec({ productId: id }), {
      loading: "Adding to wishlist...",
      success: (data: any) => {
        setIsLoading(false);
        if (data.status === "success") {
          dispatch(setWishlistCount(data.data.length));
          return data.message || "Added to wishlist!";
        }
        return data.message || "Something went wrong";
      },
      error: (err) => {
        setIsLoading(false);
        return "Failed to add to wishlist";
      },
    });
  }

  if (variant === "icon") {
    return (
      <Button
        size="icon"
        variant="secondary"
        className="h-9 w-9 rounded-full bg-white shadow-sm hover:bg-red-50 hover:text-red-600 border-none transition-all active:scale-95 disabled:opacity-50"
        onClick={handleAddToWishlist}
        disabled={isLoading}
      >
        <Heart className={`h-4 w-4 ${isLoading ? "animate-pulse" : ""}`} />
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      className="w-full h-12 hover:text-red-600 hover:border-red-600 transition-colors group"
      onClick={handleAddToWishlist}
      disabled={isLoading}
    >
      <Heart
        className={`mr-2 h-4 w-4 group-hover:fill-red-600 transition-colors ${isLoading ? "animate-pulse" : ""}`}
      />
      Add to Wishlist
    </Button>
  );
}
