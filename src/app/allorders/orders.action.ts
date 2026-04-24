"use server";

import { getUserToken } from "@/src/app/myUtil";

export async function getUserOrdersAction() {
  try {
    const tokenStr = await getUserToken();
    if (!tokenStr || typeof tokenStr !== "string") {
      return { status: "fail", message: "Unauthorized. NO token found." };
    }

    // Decode JWT payload to extract User ID from the middle segment
    const parts = tokenStr.split(".");
    if (parts.length !== 3) {
      return { status: "fail", message: "Invalid token format." };
    }

    const payloadBase64 = parts[1];
    // Base64Url decode logic
    const base64 = payloadBase64.replace(/-/g, "+").replace(/_/g, "/");
    const payloadDecoded = Buffer.from(base64, "base64").toString("utf-8");
    const payload = JSON.parse(payloadDecoded);

    const userId = payload.id || payload._id || payload.userId;

    if (!userId) {
      return { status: "fail", message: "User ID missing from token." };
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/orders/user/${userId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      },
    );

    const json = await res.json();
    return {
      status: "success",
      data: json || [],
    };
  } catch (error) {
    console.error("Failed fetching orders:", error);
    return {
      status: "error",
      message: "Network error occurred. Please try again later.",
      data: [],
    };
  }
}
