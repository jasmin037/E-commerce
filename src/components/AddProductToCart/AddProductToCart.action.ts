"use server";

import { getUserToken } from "@/src/app/myUtil";
import { ProductCartId } from "./AddProductToCart.interface";
import { revalidatePath } from "next/cache";

export async function AddProductToCartSec(data: ProductCartId) {
  try {
    const token = await getUserToken();
    if (!token)
      return {
        status: "fail",
        message: "Unauthorized",
        numOfCartItems: 0,
        cardId: null,
        totalCartPrice: 0,
        products: [],
      };

    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/cart`, {
      method: "POST",
      headers: {
        token: token as string,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    revalidatePath("/cart");

    if (json.status === "success") {
      return {
        status: "success",
        message: json.message || "Product added to cart",
        numOfCartItems: json.numOfCartItems,
        cardId: json.cartId,
        totalCartPrice: json.data?.totalCartPrice || 0,
        products: json.data?.products || [],
      };
    }

    return {
      status: json.status || "fail",
      message: json.message || "Could not add product to cart",
      numOfCartItems: 0,
      cardId: null,
      totalCartPrice: 0,
      products: [],
    };
  } catch (e) {
    return {
      status: "error",
      message: "Network error while adding to cart",
      numOfCartItems: 0,
      cardId: null,
      totalCartPrice: 0,
      products: [],
    };
  }
}

export async function getCartItems() {
  try {
    const token = await getUserToken();
    if (!token)
      return {
        products: [],
        totalCartPrice: 0,
        numOfCartItems: 0,
        cartId: null,
      };

    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/cart`, {
      method: "GET",
      headers: {
        token: token as string,
      },
      cache: "force-cache",
    });
    const json = await res.json();
    if (json.data) {
      const {
        data: { products, totalCartPrice },
        numOfCartItems,
        cartId,
      } = json;
      return { products, totalCartPrice, numOfCartItems, cartId };
    }
    return { products: [], totalCartPrice: 0, numOfCartItems: 0, cartId: null };
  } catch (e) {
    return { products: [], totalCartPrice: 0, numOfCartItems: 0, cartId: null };
  }
}

export async function RemoveProductFromCartSec(productId: string) {
  try {
    const token = await getUserToken();
    if (!token) return { status: "fail", message: "Unauthorized" };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/cart/${productId}`,
      {
        method: "DELETE",
        headers: {
          token: token as string,
        },
      },
    );
    const json = await res.json();
    revalidatePath("/cart");

    if (json.status === "success") {
      return {
        status: "success",
        message: json.message || "Product removed from cart",
        numOfCartItems: json.numOfCartItems,
        data: json.data,
      };
    }

    return {
      status: json.status || "fail",
      message: json.message || "Could not remove product from cart",
      numOfCartItems: json.numOfCartItems,
    };
  } catch (e) {
    return { status: "error", message: "Network error while removing from cart" };
  }
}

export async function UpdateProductQuantitySec(
  productId: string,
  count: number,
) {
  try {
    const token = await getUserToken();
    if (!token) return { status: "fail", message: "Unauthorized" };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/cart/${productId}`,
      {
        method: "PUT",
        headers: {
          token: token as string,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ count }),
      },
    );
    const json = await res.json();
    revalidatePath("/cart");

    if (json.status === "success") {
      return {
        status: "success",
        message: json.message || "Cart updated",
        numOfCartItems: json.numOfCartItems,
        data: json.data,
      };
    }

    return {
      status: json.status || "fail",
      message: json.message || "Could not update quantity",
      numOfCartItems: json.numOfCartItems,
    };
  } catch (e) {
    return { status: "error", message: "Network error while updating quantity" };
  }
}

