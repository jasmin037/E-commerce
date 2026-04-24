"use client";

import * as React from "react";
import Link from "next/link";
import { Mail, Loader2, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import { StepIndicator } from "./StepIndicator";
import { forgotPasswordAction } from "./forgot-password.actions";

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [emailError, setEmailError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  function validateEmail(value: string) {
    if (!value) return "Email is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
    return "";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) { setEmailError(err); return; }
    setEmailError("");
    setLoading(true);

    const result = await forgotPasswordAction(email);
    setLoading(false);

    if (result.status === "success") {
      toast.success(result.message);
      // Store email in sessionStorage so verify & reset pages can use it
      sessionStorage.setItem("fp_email", email);
      router.push("/verify-reset-code");
    } else {
      toast.error(result.message);
    }
  }

  return (
    <div className="bg-white p-8 md:p-10 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100 w-full max-w-md">
      {/* Header */}
      <div className="text-center mb-7">
        <h2 className="text-xl font-bold text-green-600 mb-1">FreshCart</h2>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Forgot Password?</h3>
        <p className="text-gray-500 text-sm">No worries, we&apos;ll send you a reset code</p>
      </div>

      {/* Step indicator */}
      <StepIndicator currentStep={1} />

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Email */}
        <div className="space-y-1.5">
          <label htmlFor="fp-email" className="block text-xs font-semibold text-gray-700 uppercase tracking-wide">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              id="fp-email"
              type="email"
              autoFocus
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (emailError) setEmailError(""); }}
              className={`pl-9 h-11 rounded-lg border text-sm transition-colors ${
                emailError ? "border-red-400 focus:ring-red-400" : "border-gray-200 focus:border-green-600 focus:ring-green-600"
              }`}
            />
          </div>
          {emailError && <p className="text-xs text-red-500 font-medium">{emailError}</p>}
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg text-sm shadow-sm transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
          {loading ? "Sending..." : "Send Reset Code"}
        </Button>
      </form>

      <div className="mt-5 text-center">
        <Link href="/login" className="inline-flex items-center gap-1.5 text-sm text-green-600 hover:text-green-700 font-medium transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Sign In
        </Link>
      </div>

      <div className="mt-6 pt-5 border-t border-gray-100 text-center">
        <p className="text-sm text-gray-500">
          Remember your password?{" "}
          <Link href="/login" className="text-green-600 hover:text-green-700 font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
