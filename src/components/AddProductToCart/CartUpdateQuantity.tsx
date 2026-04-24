"use client";

import { Minus, Plus } from "lucide-react";
import { Button } from "../ui/button";
import { UpdateProductQuantitySec } from "./AddProductToCart.action";
import { toast } from "sonner";
import React from "react";
import { useDispatch } from "react-redux";
import { setCartCount } from "@/Redux/features/cart/cartSlice";

interface CartUpdateQuantityProps {
  id: string;
  initialCount: number;
}

export default function CartUpdateQuantity({
  id,
  initialCount,
}: CartUpdateQuantityProps) {
  const [isLoading, setIsLoading] = React.useState(false);
  const dispatch = useDispatch();

  async function handleUpdate(newCount: number) {
    if (newCount < 1) return;
    setIsLoading(true);
    const res = await UpdateProductQuantitySec(id, newCount);
    if (res.status === "success") {
      dispatch(setCartCount(res.numOfCartItems));
      toast.success("Quantity updated");
    } else {
      toast.error(res.message || "Failed to update quantity");
    }
    setIsLoading(false);
  }

  return (
    <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1 w-fit">
      <Button
        size="icon"
        variant="ghost"
        className="h-8 w-8 rounded-md hover:bg-white hover:shadow-sm"
        onClick={() => handleUpdate(initialCount - 1)}
        disabled={isLoading || initialCount <= 1}
      >
        <Minus className="h-4 w-4" />
      </Button>
      <span className="w-8 text-center font-bold text-gray-700">
        {isLoading ? "..." : initialCount}
      </span>
      <Button
        size="icon"
        variant="ghost"
        className="h-8 w-8 rounded-md hover:bg-white hover:shadow-sm text-green-600"
        onClick={() => handleUpdate(initialCount + 1)}
        disabled={isLoading}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
