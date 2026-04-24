"use client";

import { Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { RemoveProductFromCartSec } from "./AddProductToCart.action";
import { toast } from "sonner";
import React from "react";
import { useDispatch } from "react-redux";
import { setCartCount } from "@/Redux/features/cart/cartSlice";

export default function RemoveFromCartButton({ id }: { id: string }) {
  const [isLoading, setIsLoading] = React.useState(false);
  const dispatch = useDispatch();

  async function handleRemove() {
    setIsLoading(true);
    toast.promise(RemoveProductFromCartSec(id), {
      loading: "Removing product from cart...",
      success: (res) => {
        setIsLoading(false);
        if (res.status === "success") {
          dispatch(setCartCount(res.numOfCartItems));
          return res.message || "Item removed successfully!";
        }
        throw new Error(res.message || "Failed to remove item");
      },
      error: (err) => {
        setIsLoading(false);
        return err.message || "Something went wrong while removing the item";
      },
    });
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      className="text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors"
      onClick={handleRemove}
      disabled={isLoading}
    >
      <Trash2 className="h-5 w-5" />
    </Button>
  );
}
