"use server";

import { getUserToken } from "@/src/app/myUtil";

export async function changePasswordAction(data: {
  currentPassword: string;
  password: string;
  rePassword: string;
}) {
  try {
    const token = await getUserToken();
    if (!token) {
      return {
        status: "fail",
        message: "Unauthorized. Please log in again.",
      };
    }

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/users/changeMyPassword`,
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

    if (json.message === "success" || json.token) {
      return {
        status: "success",
        message: "Password changed successfully. Please log in again.",
      };
    }

    return {
      status: "fail",
      message: json.message || json.errors?.msg || "Failed to change password.",
    };
  } catch (error) {
    return {
      status: "error",
      message: "A network error occurred. Please try again later.",
    };
  }
}
