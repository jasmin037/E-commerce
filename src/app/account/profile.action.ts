"use server";

import { getUserToken } from "@/src/app/myUtil";

export async function getUserProfileAction() {
  try {
    const token = await getUserToken();
    if (!token) {
      return { status: "fail", message: "Unauthorized. Please log in again." };
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/auth/profile`,
      {
        method: "GET",
        headers: {
          token: token as string,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      },
    );

    const json = await res.json();

    if (res.ok && json.status !== "fail") {
      return {
        status: "success",
        data: json.data || json.user || json,
      };
    }

    return {
      status: "fail",
      message: json.message || "Failed to fetch profile.",
    };
  } catch (error) {
    return {
      status: "error",
      message: "Network error occurred. Please try again later.",
    };
  }
}

export async function updateProfileAction(data: {
  name: string;
  email: string;
  phone: string;
}) {
  try {
    const token = await getUserToken();
    if (!token) {
      return { status: "fail", message: "Unauthorized. Please log in again." };
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/users/updateMe/`,
      {
        method: "PUT",
        headers: {
          token: token as string,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const json = await res.json();

    if (res.ok && json.status !== "fail") {
      return {
        status: "success",
        message: "Profile updated successfully.",
        data: json.data || json.user || json,
      };
    }

    return {
      status: "fail",
      message: json.message || json.errors?.msg || "Failed to update profile.",
    };
  } catch (error) {
    return {
      status: "error",
      message: "Network error occurred. Please try again later.",
    };
  }
}
