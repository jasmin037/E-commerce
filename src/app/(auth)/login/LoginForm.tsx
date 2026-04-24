"use client";


import { Controller, useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus, Mail, Lock, Eye, Users, Star } from "lucide-react";
import Link from "next/link";
import { handleLogin } from "./Login.services";
import { toast } from "sonner";
import { redirect, useRouter } from "next/navigation";
import { Field, FieldError, FieldLabel } from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";
import AppButton from "@/src/components/shared/AppButton/AppButton";
import { signIn } from "next-auth/react";

const schema = zod.object({
  email: zod
    .string()
    .regex(
      /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
      "Enter Valid Email",
    ),
  password: zod
    .string()
    .regex(
      /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
      "Enter Valid Password",
    ),
});

export default function LoginForm() {
    const router = useRouter();
  const { handleSubmit, register, control, reset } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(schema),
  });

  function editLogin(data:any){
    
    toast.promise(signIn("credentials",{...data , redirect: false}), {
      loading:"Please Wait Check your credentials",
    success:function(data){
        location.href = '/'
        return "Welcome"
    },
    error:function(data){
        return "Incorrect Email or Password"
    },
    position:"top-center",
})
  }
  return (
    <div className="bg-white p-8 md:p-10 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-gray-100 max-w-md w-full">
      <div className="text-center mb-8">
        <h2 className="text-xl font-bold text-green-600 mb-1">
          FreshCart
        </h2>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome Back!
        </h3>
        <p className="text-gray-500 text-sm">
          Sign in to continue your fresh shopping experience
        </p>
      </div>

      <div className="flex flex-col gap-3 mb-6">
        <button
          type="button"
          className="flex items-center justify-center gap-2 py-2.5 px-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          onClick={_ => (signIn('google'))}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"
            />
          </svg>
          <span className="text-sm font-medium text-gray-700">Continue with Google</span>
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-2 py-2.5 px-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          onClick={_ => (signIn('facebook'))}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#1877F2"
              d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
            />
          </svg>
          <span className="text-sm font-medium text-gray-700">Continue with Facebook</span>
        </button>
      </div>

      <div className="relative mb-6 flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex justify-center text-[11px] font-medium tracking-wider uppercase">
          <span className="px-3 bg-white text-gray-400">OR CONTINUE WITH EMAIL</span>
        </div>
      </div>

      <form onSubmit={handleSubmit(editLogin)} className="space-y-4">
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel
                htmlFor={field.name}
                className="text-xs font-semibold mb-1.5 inline-block text-gray-700"
              >
                Email Address
              </FieldLabel>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your email"
                  autoComplete="off"
                  type="email"
                  className="pl-9 pr-3 h-11 bg-white border-gray-200 focus:border-green-600 focus:ring-1 focus:ring-green-600 w-full rounded-lg text-sm transition-colors"
                />
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <div className="flex items-center justify-between mb-1.5">
                <FieldLabel
                  htmlFor={field.name}
                  className="text-xs font-semibold text-gray-700"
                >
                  Password
                </FieldLabel>
                <Link href="/forgot-password" className="text-green-600 hover:text-green-700 text-xs font-medium transition-colors">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your password"
                  autoComplete="new-password"
                  type="password"
                  className="pl-9 pr-10 h-11 bg-white border-gray-200 focus:border-green-600 focus:ring-1 focus:ring-green-600 w-full rounded-lg text-sm transition-colors"
                />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                   <Eye className="w-4 h-4" />
                </button>
              </div>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <div className="flex items-center space-x-2 pt-1">
          <input type="checkbox" id="keep-signed" className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-600 cursor-pointer" />
          <label htmlFor="keep-signed" className="text-xs font-medium text-gray-600 cursor-pointer select-none">Keep me signed in</label>
        </div>

        <AppButton
          className="bg-green-600 hover:bg-green-700 h-11 w-full text-white text-sm font-semibold rounded-lg shadow-sm transition-colors mt-2"
          type="submit"
        >
          Sign In
        </AppButton>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          New to FreshCart?{" "}
          <Link
            href="/register"
            className="text-green-600 hover:text-green-700 font-medium transition-colors"
          >
            Create an account
          </Link>
        </p>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center gap-6">
        <div className="flex items-center gap-1.5 text-[10px] font-medium text-gray-500 uppercase">
          <Lock className="w-3 h-3 text-gray-400" /> SSL Secured
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-medium text-gray-500 uppercase">
          <Users className="w-3 h-3 text-gray-400" /> 50K+ Users
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-medium text-gray-500 uppercase">
          <Star className="w-3 h-3 text-gray-400" /> 4.9 Rating
        </div>
      </div>
    </div>
  );
}
