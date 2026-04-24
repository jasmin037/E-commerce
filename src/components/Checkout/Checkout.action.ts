"use server";

import { getUserToken } from "@/src/app/myUtil";
import { revalidatePath } from "next/cache";

export interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
}

export async function createCashOrderAction(
  cartId: string,
  shippingAddress: ShippingAddress,
) {
  try {
    const token = await getUserToken();
    if (!token) return { status: "fail", message: "Unauthorized" };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/orders/${cartId}`,
      {
        method: "POST",
        headers: {
          token: token as string,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ shippingAddress }),
      },
    );
    const json = await res.json();

    revalidatePath("/cart");
    return {
      status: json.status || "fail",
      message: json.message || "Error executing cash order",
      data: json.data,
    };
  } catch (e) {
    return { status: "error", message: "Network error placing cash order" };
  }
}

export async function createOnlineOrderAction(
  cartId: string,
  shippingAddress: ShippingAddress,
  redirectUrl: string,
) {
  try {
    const token = await getUserToken();
    if (!token) return { status: "fail", message: "Unauthorized" };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/orders/checkout-session/${cartId}?url=${encodeURIComponent(redirectUrl)}`,
      {
        method: "POST",
        headers: {
          token: token as string,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ shippingAddress }),
      },
    );
    const json = await res.json();

    return {
      status: json.status || "fail",
      message: json.message || "Error initializing online order session",
      sessionUrl: json.session?.url || null,
    };
  } catch (e) {
    return {
      status: "error",
      message: "Network error processing online order session",
    };
  }
}
