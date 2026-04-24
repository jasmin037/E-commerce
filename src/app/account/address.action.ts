"use server";

import { getUserToken } from "@/src/app/myUtil";
import { revalidatePath } from "next/cache";

export interface AddressData {
  name: string;
  details: string;
  phone: string;
  city: string;
}

export async function addAddressAction(data: AddressData) {
  try {
    const token = await getUserToken();
    if (!token) {
      return {
        status: "fail",
        message: "Unauthorized. Please log in again.",
      };
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/addresses`,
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

    if (json.status === "success" || json.message === "success") {
      revalidatePath("/account");
      return {
        status: "success",
        message: "Address added successfully!",
        data: json.data,
      };
    }

    return {
      status: "fail",
      message: json.message || "Failed to add address.",
    };
  } catch (error) {
    return {
      status: "error",
      message: "A network error occurred. Please try again later.",
    };
  }
}

export async function getUserAddresses() {
  try {
    const token = await getUserToken();
    if (!token) return { status: "fail", data: [] };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/addresses`,
      {
        method: "GET",
        headers: {
          token: token as string,
        },
        cache: "no-store",
      },
    );

    const json = await res.json();
    return {
      status: json.status || "success",
      data: json.data || [],
    };
  } catch (error) {
    return { status: "error", data: [] };
  }
}

export async function deleteAddressAction(addressId: string) {
  try {
    const token = await getUserToken();
    if (!token) return { status: "fail", message: "Unauthorized." };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/addresses/${addressId}`,
      {
        method: "DELETE",
        headers: {
          token: token as string,
        },
      },
    );

    const json = await res.json();
    if (json.status === "success" || json.message === "success") {
      revalidatePath("/account");
      return {
        status: "success",
        message: "Address deleted successfully!",
      };
    }

    return {
      status: "fail",
      message: json.message || "Failed to delete address.",
    };
  } catch (error) {
    return {
      status: "error",
      message: "An error occurred during deletion. Please try again.",
    };
  }
}
