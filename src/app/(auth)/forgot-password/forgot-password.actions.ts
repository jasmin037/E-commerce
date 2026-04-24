"use server";

export async function forgotPasswordAction(email: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/forgotPasswords`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      }
    );
    const json = await res.json();
    console.log("[forgotPassword] status:", res.status, "body:", json);

    // Accept any 2xx response
    if (res.ok) {
      return { status: "success", message: json.message || "Reset code sent to your email." };
    }
    return { status: "fail", message: json.message || "Failed to send reset code." };
  } catch (err) {
    console.error("[forgotPassword] error:", err);
    return { status: "error", message: "Network error. Please try again." };
  }
}

export async function verifyResetCodeAction(resetCode: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/verifyResetCode`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resetCode }),
      }
    );
    const json = await res.json();
    console.log("[verifyResetCode] status:", res.status, "body:", json);

    if (res.ok) {
      return { status: "success" };
    }
    return { status: "fail", message: json.message || "Invalid or expired code." };
  } catch (err) {
    console.error("[verifyResetCode] error:", err);
    return { status: "error", message: "Network error. Please try again." };
  }
}

export async function resetPasswordAction(email: string, newPassword: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/resetPassword`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword }),
      }
    );
    const json = await res.json();
    console.log("[resetPassword] status:", res.status, "body:", json);

    if (res.ok) {
      return { status: "success", message: "Password reset successfully!" };
    }
    return { status: "fail", message: json.message || "Failed to reset password." };
  } catch (err) {
    console.error("[resetPassword] error:", err);
    return { status: "error", message: "Network error. Please try again." };
  }
}
