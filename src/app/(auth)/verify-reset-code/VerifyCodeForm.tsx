"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2, ArrowLeft, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";
import { StepIndicator } from "../forgot-password/StepIndicator";
import { verifyResetCodeAction } from "../forgot-password/forgot-password.actions";

const RESEND_COOLDOWN = 60;

export default function VerifyCodeForm() {
  const router = useRouter();
  const [code, setCode] = React.useState("");
  const [codeError, setCodeError] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [countdown, setCountdown] = React.useState(RESEND_COOLDOWN);
  const [canResend, setCanResend] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const email =
    typeof window !== "undefined" ? sessionStorage.getItem("fp_email") || "" : "";

  // Countdown timer
  React.useEffect(() => {
    if (countdown <= 0) { setCanResend(true); return; }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  // Auto-focus
  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  async function handleResend() {
    if (!canResend) return;
    const { forgotPasswordAction } = await import("../forgot-password/forgot-password.actions");
    const result = await forgotPasswordAction(email);
    if (result.status === "success") {
      toast.success("A new reset code has been sent.");
      setCountdown(RESEND_COOLDOWN);
      setCanResend(false);
      setCode("");
    } else {
      toast.error(result.message);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!code || code.length < 6) {
      setCodeError("Please enter the 6-digit code.");
      return;
    }
    setCodeError("");
    setLoading(true);
    const result = await verifyResetCodeAction(code.trim());
    setLoading(false);

    if (result.status === "success") {
      toast.success("Code verified! Set your new password.");
      router.push("/reset-password");
    } else {
      toast.error(result.message);
      setCodeError(result.message || "Invalid code.");
    }
  }

  return (
    <div className="bg-white p-8 md:p-10 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100 w-full max-w-md">
      {/* Header */}
      <div className="text-center mb-7">
        <h2 className="text-xl font-bold text-green-600 mb-1">FreshCart</h2>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Check Your Email</h3>
        <p className="text-gray-500 text-sm">
          Enter the 6-digit code sent to{" "}
          {email ? (
            <span className="font-semibold text-gray-700">{email}</span>
          ) : (
            "your email"
          )}
        </p>
      </div>

      {/* Step indicator */}
      <StepIndicator currentStep={2} />

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Code input */}
        <div className="space-y-2">
          <label htmlFor="reset-code" className="block text-xs font-semibold text-gray-700 uppercase tracking-wide">
            Verification Code
          </label>
          <Input
            id="reset-code"
            ref={inputRef}
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="• • • • • •"
            value={code}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, "").slice(0, 6);
              setCode(val);
              if (codeError) setCodeError("");
            }}
            className={`h-14 text-center text-2xl font-bold tracking-[0.4em] rounded-lg border transition-colors ${
              codeError
                ? "border-red-400 focus:ring-red-400"
                : "border-gray-200 focus:border-green-600 focus:ring-green-600"
            }`}
          />
          {codeError && <p className="text-xs text-red-500 font-medium">{codeError}</p>}
        </div>

        {/* Resend */}
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <RotateCcw className="w-3.5 h-3.5" />
          {canResend ? (
            <button type="button" onClick={handleResend} className="text-green-600 hover:text-green-700 font-semibold transition-colors">
              Resend Code
            </button>
          ) : (
            <span>
              Didn&apos;t receive the code?{" "}
              <span className="font-semibold text-green-600">
                Resend Code{" "}
                <span className="text-gray-400 font-normal">({countdown}s)</span>
              </span>
            </span>
          )}
        </div>

        <Button
          type="submit"
          disabled={loading || code.length < 6}
          className="w-full h-11 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg text-sm shadow-sm transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
          {loading ? "Verifying..." : "Verify Code"}
        </Button>
      </form>

      <div className="mt-5 text-center">
        <Link
          href="/forgot-password"
          className="inline-flex items-center gap-1.5 text-sm text-green-600 hover:text-green-700 font-medium transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Change email address
        </Link>
      </div>
    </div>
  );
}
