import { Mail, ShieldCheck, Lock } from "lucide-react";
import ForgotPasswordForm from "./ForgotPasswordForm";


export const metadata = {
  title: "Forgot Password | FreshCart",
  description: "Reset your FreshCart account password",
};

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8 bg-white">
      <div className="max-w-[1100px] w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

        {/* LEFT: Illustration */}
        <div className="order-2 lg:order-1 flex flex-col items-center text-center space-y-6">
          <div className="w-full max-w-[340px] bg-green-50 rounded-3xl p-10 flex items-center justify-center relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute w-32 h-32 bg-green-200/40 rounded-full -top-8 -left-8 blur-2xl" />
            <div className="absolute w-24 h-24 bg-green-300/30 rounded-full bottom-4 right-4 blur-xl" />

            <div className="relative z-10 flex items-end justify-center gap-4">
              {/* Mail icon card */}
              <div className="bg-white rounded-2xl p-5 shadow-lg shadow-green-100/80 -rotate-6">
                <Mail className="w-10 h-10 text-green-500" strokeWidth={1.5} />
              </div>
              {/* Lock icon card (center, larger) */}
              <div className="bg-white rounded-2xl p-6 shadow-xl shadow-green-200/80 mb-4">
                <Lock className="w-12 h-12 text-green-600" strokeWidth={1.5} />
              </div>
              {/* Shield icon card */}
              <div className="bg-white rounded-2xl p-5 shadow-lg shadow-green-100/80 rotate-6">
                <ShieldCheck className="w-10 h-10 text-green-400" strokeWidth={1.5} />
              </div>
            </div>

            {/* Dots */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              <span className="w-2 h-2 rounded-full bg-green-600" />
              <span className="w-2 h-2 rounded-full bg-green-300" />
            </div>
          </div>

          <div className="space-y-3 max-w-sm">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
              Reset Your Password
            </h2>
            <p className="text-gray-500 font-medium text-sm md:text-base leading-relaxed">
              Don&apos;t worry, it happens to the best of us. We&apos;ll help you get back into your account in no time.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 mt-2">
            <div className="flex items-center gap-2 text-gray-500 font-medium text-sm">
              <Mail className="w-4 h-4 text-green-600" />
              <span>Email Verification</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 font-medium text-sm">
              <ShieldCheck className="w-4 h-4 text-green-600" />
              <span>Secure Reset</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 font-medium text-sm">
              <Lock className="w-4 h-4 text-green-600" />
              <span>Encrypted</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Form */}
        <div className="order-1 lg:order-2 flex justify-center w-full">
          <ForgotPasswordForm />
        </div>

      </div>
    </div>
  );
}
