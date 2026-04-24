"use client";

import * as React from "react";
import { Lock, Eye, EyeOff, Loader2, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import { StepIndicator } from "../forgot-password/StepIndicator";
import { resetPasswordAction } from "../forgot-password/forgot-password.actions";

export default function ResetPasswordForm() {
  const router = useRouter();
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [showNew, setShowNew] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [errors, setErrors] = React.useState<{ newPassword?: string; confirmPassword?: string }>({});
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);

  const email =
    typeof window !== "undefined" ? sessionStorage.getItem("fp_email") || "" : "";

  function validate() {
    const errs: { newPassword?: string; confirmPassword?: string } = {};
    if (!newPassword) errs.newPassword = "New password is required.";
    else if (newPassword.length < 6) errs.newPassword = "Password must be at least 6 characters.";
    if (!confirmPassword) errs.confirmPassword = "Please confirm your password.";
    else if (newPassword !== confirmPassword) errs.confirmPassword = "Passwords do not match.";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});

    if (!email) {
      toast.error("Session expired. Please start over.");
      router.push("/forgot-password");
      return;
    }

    setLoading(true);
    const result = await resetPasswordAction(email, newPassword);
    setLoading(false);

    if (result.status === "success") {
      setSuccess(true);
      toast.success(result.message);
      sessionStorage.removeItem("fp_email");
      setTimeout(() => router.push("/login"), 2000);
    } else {
      toast.error(result.message);
    }
  }

  if (success) {
    return (
      <div className="bg-white p-8 md:p-10 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100 w-full max-w-md text-center">
        <div className="flex flex-col items-center gap-4">
          <CheckCircle2 className="w-16 h-16 text-green-500" strokeWidth={1.5} />
          <h3 className="text-2xl font-bold text-gray-900">Password Reset!</h3>
          <p className="text-gray-500 text-sm">
            Your password has been reset successfully. Redirecting you to login...
          </p>
          <div className="w-8 h-8 mt-2">
            <Loader2 className="w-8 h-8 text-green-500 animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 md:p-10 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100 w-full max-w-md">
      {/* Header */}
      <div className="text-center mb-7">
        <h2 className="text-xl font-bold text-green-600 mb-1">FreshCart</h2>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Create New Password</h3>
        <p className="text-gray-500 text-sm">Your new password must be different from previous passwords</p>
      </div>

      {/* Step indicator */}
      <StepIndicator currentStep={3} />

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* New Password */}
        <div className="space-y-1.5">
          <label htmlFor="new-password" className="block text-xs font-semibold text-gray-700 uppercase tracking-wide">
            New Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="new-password"
              type={showNew ? "text" : "password"}
              autoFocus
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => { setNewPassword(e.target.value); if (errors.newPassword) setErrors((p) => ({ ...p, newPassword: undefined })); }}
              className={`pl-9 pr-10 h-11 rounded-lg border text-sm transition-colors ${
                errors.newPassword ? "border-red-400 focus:ring-red-400" : "border-gray-200 focus:border-green-600 focus:ring-green-600"
              }`}
            />
            <button type="button" onClick={() => setShowNew((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
              {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.newPassword && <p className="text-xs text-red-500 font-medium">{errors.newPassword}</p>}
        </div>

        {/* Confirm Password */}
        <div className="space-y-1.5">
          <label htmlFor="confirm-password" className="block text-xs font-semibold text-gray-700 uppercase tracking-wide">
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="confirm-password"
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => { setConfirmPassword(e.target.value); if (errors.confirmPassword) setErrors((p) => ({ ...p, confirmPassword: undefined })); }}
              className={`pl-9 pr-10 h-11 rounded-lg border text-sm transition-colors ${
                errors.confirmPassword ? "border-red-400 focus:ring-red-400" : "border-gray-200 focus:border-green-600 focus:ring-green-600"
              }`}
            />
            <button type="button" onClick={() => setShowConfirm((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
              {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.confirmPassword && <p className="text-xs text-red-500 font-medium">{errors.confirmPassword}</p>}
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg text-sm shadow-sm transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
          {loading ? "Resetting..." : "Reset Password"}
        </Button>
      </form>
    </div>
  );
}
