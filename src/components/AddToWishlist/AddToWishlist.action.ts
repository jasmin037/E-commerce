"use server";

import { getUserToken } from "@/src/app/myUtil";

import { revalidatePath } from "next/cache";
import { ProductCartId } from "./AddToWishlist.interface";

export async function AddProductToWishlistSec(data: ProductCartId) {
  try {
    const token = await getUserToken();
    if (!token)
      return {
        status: "fail",
        message: "Unauthorized",
      };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/wishlist`,
      {
        method: "POST",
        headers: {
          token: token as string,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );
    const json = await res.json();
    console.log(json);
    revalidatePath("/wishlist");

    return {
      status: json.status || "fail",
      message: json.message || "Error",
      data: json.data,
    };
  } catch (e) {
    return {
      status: "error",
      message: "Network error",
    };
  }
}

export async function getWishlistItems() {
  try {
    const token = await getUserToken();
    if (!token)
      return {
        products: [],
      };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/wishlist`,
      {
        method: "GET",
        headers: {
          token: token as string,
        },
        cache: "no-store",
      },
    );
    const json = await res.json();
    if (json.data) {
      return { products: json.data };
    }
    return { products: [] };
  } catch (e) {
    return { products: [] };
  }
}

export async function RemoveProductFromWishlistSec(productId: string) {
  try {
    const token = await getUserToken();
    if (!token)
      return {
        status: "fail",
        message: "Unauthorized",
      };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/wishlist/${productId}`,
      {
        method: "DELETE",
        headers: {
          token: token as string,
        },
      },
    );
    const json = await res.json();
    revalidatePath("/wishlist");

    return {
      status: json.status || "fail",
      message: json.message || "Error",
      data: json.data,
    };
  } catch (e) {
    return {
      status: "error",
      message: "Network error",
    };
  }
}
