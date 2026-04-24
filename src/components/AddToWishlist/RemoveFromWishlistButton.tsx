"use client";

import { Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { RemoveProductFromWishlistSec } from "./AddToWishlist.action";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { setWishlistCount } from "@/Redux/features/wishlist/wishlistSlice";
import React from "react";

export default function RemoveFromWishlistButton({ id }: { id: string }) {
  const [isLoading, setIsLoading] = React.useState(false);
  const dispatch = useDispatch();

  async function handleRemove() {
    setIsLoading(true);
    toast.promise(RemoveProductFromWishlistSec(id), {
      loading: "Removing from wishlist...",
      success: (data: any) => {
        setIsLoading(false);
        if (data.status === "success") {
          dispatch(setWishlistCount(data.data.length));
          return data.message || "Removed from wishlist!";
        }
        return data.message || "Something went wrong";
      },
      error: (err) => {
        setIsLoading(false);
        return "Failed to remove from wishlist";
      },
    });
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      className="text-red-500 hover:text-red-700 hover:bg-red-50"
      onClick={handleRemove}
      disabled={isLoading}
    >
      <Trash2 className="h-5 w-5" />
    </Button>
  );
}
